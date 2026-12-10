import { DemoContact } from "../models/DemoContact.js";
import { DEMO_PRODUCTS, normalizeDemoProducts } from "../constants/demoProducts.js";
import { paginatedResponse } from "../utils/apiResponse.js";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[0-9]{10}$/;

function validateContactFields({ name, email, phone, role, products }, { partial = false } = {}) {
  if (!partial) {
    if (!name || !email || !phone || !role) {
      return "All fields are required";
    }
  }
  if (email !== undefined && email !== "" && !emailRegex.test(email)) {
    return "Please provide a valid email";
  }
  if (phone !== undefined && phone !== "" && !phoneRegex.test(phone)) {
    return "Please provide a valid 10-digit phone number";
  }
  if (products !== undefined) {
    const normalized = normalizeDemoProducts(products);
    if (!normalized.length) {
      return "Assign at least one product";
    }
  }
  return null;
}

export const createDemoContact = async (req, res) => {
  const { name, email, phone, role, products, isActive } = req.body;
  const error = validateContactFields({ name, email, phone, role, products });
  if (error) {
    return res.status(400).json({ success: false, message: error });
  }

  const existing = await DemoContact.findOne({ email: email.toLowerCase().trim() });
  if (existing) {
    return res.status(409).json({
      success: false,
      message: "Demo contact with this email already exists",
    });
  }

  const contact = await DemoContact.create({
    name: name.trim(),
    email: email.toLowerCase().trim(),
    phone: phone.trim(),
    role: role.trim(),
    products: normalizeDemoProducts(products),
    isActive: isActive !== false,
  });

  return res.status(201).json({
    success: true,
    message: "Demo contact created successfully",
    data: contact,
  });
};

export const listDemoContacts = async (req, res) => {
  const {
    page = 1,
    limit = 10,
    sort = "-createdAt",
    search,
    product,
    isActive,
    role,
  } = req.query;

  const filters = {};
  if (search) {
    filters.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
      { phone: { $regex: search, $options: "i" } },
      { role: { $regex: search, $options: "i" } },
    ];
  }
  if (product && DEMO_PRODUCTS.includes(product)) {
    filters.products = product;
  }
  if (role) {
    filters.role = role;
  }
  if (isActive !== undefined && isActive !== "" && isActive !== "all") {
    filters.isActive = isActive === "true" || isActive === true;
  }

  const [data, total] = await Promise.all([
    DemoContact.find(filters)
      .sort(sort)
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit)),
    DemoContact.countDocuments(filters),
  ]);

  return res.json(
    paginatedResponse({
      data,
      total,
      page: Number(page),
      limit: Number(limit),
    })
  );
};

export const updateDemoContact = async (req, res) => {
  const { id } = req.params;
  const { name, email, phone, role, products, isActive } = req.body;

  const contact = await DemoContact.findById(id);
  if (!contact) {
    return res.status(404).json({ success: false, message: "Demo contact not found" });
  }

  const error = validateContactFields({ name, email, phone, role, products }, { partial: true });
  if (error) {
    return res.status(400).json({ success: false, message: error });
  }

  if (email && email.toLowerCase().trim() !== contact.email) {
    const existing = await DemoContact.findOne({
      email: email.toLowerCase().trim(),
      _id: { $ne: id },
    });
    if (existing) {
      return res.status(409).json({ success: false, message: "Email already exists" });
    }
  }

  if (name !== undefined) contact.name = name.trim();
  if (email !== undefined) contact.email = email.toLowerCase().trim();
  if (phone !== undefined) contact.phone = phone.trim();
  if (role !== undefined) contact.role = role.trim();
  if (products !== undefined) contact.products = normalizeDemoProducts(products);
  if (isActive !== undefined) contact.isActive = Boolean(isActive);

  await contact.save();

  return res.json({
    success: true,
    message: "Demo contact updated successfully",
    data: contact,
  });
};

export const deleteDemoContact = async (req, res) => {
  const contact = await DemoContact.findByIdAndDelete(req.params.id);
  if (!contact) {
    return res.status(404).json({ success: false, message: "Demo contact not found" });
  }
  return res.json({
    success: true,
    message: "Demo contact deleted successfully",
  });
};

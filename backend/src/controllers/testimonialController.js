import { Testimonial } from "../models/Testimonial.js";
import { paginatedResponse } from "../utils/apiResponse.js";

const normalizeTestimonialPayload = (payload = {}) => ({
  ...payload,
  rating: payload.rating !== undefined ? Math.min(5, Math.max(1, Number(payload.rating) || 5)) : 5,
  order: payload.order !== undefined ? Number(payload.order) || 0 : 0,
});

const buildFilters = ({ q, status }, includeInactive = false) => {
  const filter = {};

  if (status) {
    filter.status = status;
  } else if (!includeInactive) {
    filter.status = "active";
  }

  if (q) {
    filter.$or = [
      { name: { $regex: q, $options: "i" } },
      { role: { $regex: q, $options: "i" } },
      { company: { $regex: q, $options: "i" } },
      { content: { $regex: q, $options: "i" } },
    ];
  }

  return filter;
};

export const listTestimonials = async (req, res) => {
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 10);
  const sort = req.query.sort || "order -createdAt";
  const includeInactive = Boolean(req.headers.authorization);
  const filter = buildFilters(req.query, includeInactive);

  const [data, total] = await Promise.all([
    Testimonial.find(filter).sort(sort).skip((page - 1) * limit).limit(limit),
    Testimonial.countDocuments(filter),
  ]);

  return res.json(paginatedResponse({ data, total, page, limit }));
};

export const getTestimonial = async (req, res) => {
  const testimonial = await Testimonial.findById(req.params.id);
  if (!testimonial) return res.status(404).json({ message: "Testimonial not found" });
  return res.json(testimonial);
};

export const createTestimonial = async (req, res) => {
  const testimonial = await Testimonial.create(normalizeTestimonialPayload(req.body));
  return res.status(201).json(testimonial);
};

export const updateTestimonial = async (req, res) => {
  const payload = normalizeTestimonialPayload(req.body);
  const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, payload, {
    new: true,
    runValidators: true,
  });
  if (!testimonial) return res.status(404).json({ message: "Testimonial not found" });
  return res.json(testimonial);
};

export const deleteTestimonial = async (req, res) => {
  const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
  if (!testimonial) return res.status(404).json({ message: "Testimonial not found" });
  return res.json({ message: "Testimonial deleted" });
};

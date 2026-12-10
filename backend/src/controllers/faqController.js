import { Faq } from "../models/Faq.js";
import { paginatedResponse } from "../utils/apiResponse.js";

const normalizeFaqPayload = (payload = {}) => ({
  ...payload,
  order: payload.order !== undefined ? Number(payload.order) || 0 : 0,
});

const buildFilters = ({ q, status, category }, includeInactive = false) => {
  const filter = {};

  if (status) {
    filter.status = status;
  } else if (!includeInactive) {
    filter.status = "active";
  }

  if (category) {
    filter.category = category;
  }

  if (q) {
    filter.$or = [
      { question: { $regex: q, $options: "i" } },
      { answer: { $regex: q, $options: "i" } },
      { category: { $regex: q, $options: "i" } },
    ];
  }

  return filter;
};

export const listFaqs = async (req, res) => {
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 10);
  const sort = req.query.sort || "order -createdAt";
  const includeInactive = Boolean(req.headers.authorization);
  const filter = buildFilters(req.query, includeInactive);

  const [data, total] = await Promise.all([
    Faq.find(filter).sort(sort).skip((page - 1) * limit).limit(limit),
    Faq.countDocuments(filter),
  ]);

  return res.json(paginatedResponse({ data, total, page, limit }));
};

export const getFaq = async (req, res) => {
  const faq = await Faq.findById(req.params.id);
  if (!faq) return res.status(404).json({ message: "FAQ not found" });
  return res.json(faq);
};

export const createFaq = async (req, res) => {
  const faq = await Faq.create(normalizeFaqPayload(req.body));
  return res.status(201).json(faq);
};

export const updateFaq = async (req, res) => {
  const payload = normalizeFaqPayload(req.body);
  const faq = await Faq.findByIdAndUpdate(req.params.id, payload, {
    new: true,
    runValidators: true,
  });
  if (!faq) return res.status(404).json({ message: "FAQ not found" });
  return res.json(faq);
};

export const deleteFaq = async (req, res) => {
  const faq = await Faq.findByIdAndDelete(req.params.id);
  if (!faq) return res.status(404).json({ message: "FAQ not found" });
  return res.json({ message: "FAQ deleted" });
};

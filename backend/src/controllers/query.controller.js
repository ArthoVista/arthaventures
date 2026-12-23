const { z } = require("zod");
const {
  saveQueryToGoogleSheets,
} = require("../services/googleSheets.service");

const querySchema = z.object({
  name: z.string().trim().min(2).max(150),
  phone: z.string()
    .trim()
    .min(10)
    .max(15)
    .regex(/^[0-9+\-\s]+$/),
  email: z.union([
    z.string().trim().email().max(254),
    z.literal(""),
  ]).optional().default(""),
  service: z.string().trim().max(150).optional().default(""),
  message: z.string().trim().min(3).max(3000),
  source: z.enum(["Contact Page", "Service Page"]).default("Contact Page"),
  website: z.string().max(200).optional().default(""),
});

async function createQuery(req, res, next) {
  try {
    const validation = querySchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Please check the submitted information.",
        errors: validation.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    const query = validation.data;

    // Honeypot: silently accept bot submissions without saving them.
    if (query.website) {
      return res.status(200).json({
        success: true,
        message: "Query received.",
      });
    }

    await saveQueryToGoogleSheets(query);

    return res.status(201).json({
      success: true,
      message: "Your query has been submitted successfully.",
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { createQuery };
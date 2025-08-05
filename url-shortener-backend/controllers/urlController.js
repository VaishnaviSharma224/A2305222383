import { nanoid } from "nanoid";
import Url from "../models/Url.js";

const BASE_URL = process.env.BASE_URL;

export const createShortUrl = async (req, res) => {
  try {
    const { url, shortcode, validity } = req.body;
    const shortCode = shortcode || nanoid(6);
    const expiryMinutes = validity || 60;

    const expiry = new Date(Date.now() + expiryMinutes * 60000);

    const existing = await Url.findOne({ shortCode });
    if (existing) {
      return res.status(400).json({ message: "Shortcode already exists" });
    }

    const newUrl = await Url.create({
      originalUrl: url,
      shortCode,
      expiry,
    });

    res.json({
      shortLink: `${BASE_URL}/${shortCode}`,
      expiry,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const redirectToOriginal = async (req, res) => {
  try {
    const { shortCode } = req.params;
    const entry = await Url.findOne({ shortCode });

    if (!entry) return res.status(404).send("Short URL not found");
    if (entry.expiry < new Date()) return res.status(410).send("Link expired");

    res.redirect(entry.originalUrl);
  } catch (err) {
    res.status(500).send("Internal Server Error");
  }
};

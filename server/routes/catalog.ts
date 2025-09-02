import { RequestHandler } from "express";

export const listCategories: RequestHandler = (_req, res) => {
  const categories = [
    { name: "Flowers", slug: "flowers", icon: "flower" },
    { name: "Cakes", slug: "cakes", icon: "cake" },
    { name: "Plants", slug: "plants", icon: "plant" },
    { name: "Chocolates", slug: "chocolates", icon: "chocolate" },
    { name: "Hampers", slug: "hampers", icon: "hamper" },
    { name: "Personalized", slug: "personalized", icon: "personalized" },
  ];
  res.json(categories);
};

export const checkServiceability: RequestHandler = (req, res) => {
  const pincode = String(req.query.pincode || "");
  const serviceable = pincode.length === 6;
  const city = serviceable ? "New Delhi" : undefined;
  const eta = serviceable ? "Order within 45m for today" : undefined;
  res.json({ pincode, serviceable, city, eta });
};

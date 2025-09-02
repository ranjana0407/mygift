import "dotenv/config";
import { connectMongo } from "./db";
import { UserModel } from "./models/User";
import { CategoryModel } from "./models/Catalog";
import { hashPassword } from "./auth";

async function run() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI not set");
  await connectMongo(uri);

  const adminEmail = process.env.SEED_ADMIN_EMAIL || "admin@giftnova.app";
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || "admin123";

  const admin = await UserModel.findOne({ email: adminEmail });
  if (!admin) {
    await UserModel.create({
      name: "Admin",
      email: adminEmail,
      role: "ADMIN",
      passwordHash: await hashPassword(adminPassword),
    });
    console.log(`Seeded admin: ${adminEmail} / ${adminPassword}`);
  } else {
    console.log("Admin user exists");
  }

  const categories = [
    { name: "Flowers", slug: "flowers" },
    { name: "Cakes", slug: "cakes" },
    { name: "Plants", slug: "plants" },
    { name: "Chocolates", slug: "chocolates" },
    { name: "Hampers", slug: "hampers" },
    { name: "Personalized", slug: "personalized" },
  ];
  for (const c of categories) {
    const exists = await CategoryModel.findOne({ slug: c.slug });
    if (!exists) await CategoryModel.create(c);
  }
  console.log("Seeded categories");
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});

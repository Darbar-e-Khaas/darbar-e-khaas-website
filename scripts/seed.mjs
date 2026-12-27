import fs from "node:fs";
import path from "node:path";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import {
  defaultContent,
  defaultGallery,
  defaultMenu,
  defaultServices,
  defaultSettings,
  defaultTestimonials,
} from "../lib/defaults.ts";

function loadEnv(file) {
  if (!fs.existsSync(file)) return;
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const match = trimmed.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
    if (!match) continue;
    if (!process.env[match[1]]) {
      process.env[match[1]] = match[2].trim().replace(/^['"]|['"]$/g, "");
    }
  }
}

loadEnv(path.join(process.cwd(), ".env.local"));
loadEnv(path.join(process.cwd(), ".env"));

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error(
    "MONGODB_URI is missing. Copy .env.example to .env.local and add your MongoDB connection string."
  );
  process.exit(1);
}

const options = { bufferCommands: false };
if (process.env.MONGODB_DB) options.dbName = process.env.MONGODB_DB;

const Admin = mongoose.model(
  "AdminUser",
  new mongoose.Schema(
    {
      name: String,
      email: { type: String, unique: true, lowercase: true, trim: true },
      passwordHash: String,
    },
    { strict: false, timestamps: true }
  )
);
const MenuCategory = mongoose.model(
  "MenuCategory",
  new mongoose.Schema({}, { strict: false, timestamps: true })
);
const MenuItem = mongoose.model(
  "MenuItem",
  new mongoose.Schema({}, { strict: false, timestamps: true })
);
const Service = mongoose.model(
  "Service",
  new mongoose.Schema({}, { strict: false, timestamps: true })
);
const GalleryImage = mongoose.model(
  "GalleryImage",
  new mongoose.Schema({}, { strict: false, timestamps: true })
);
const Testimonial = mongoose.model(
  "Testimonial",
  new mongoose.Schema({}, { strict: false, timestamps: true })
);
const Setting = mongoose.model(
  "Setting",
  new mongoose.Schema({}, { strict: false, timestamps: true, minimize: false })
);
const Content = mongoose.model(
  "Content",
  new mongoose.Schema({}, { strict: false, timestamps: true, minimize: false })
);

function stripId(obj) {
  const copy = { ...obj };
  delete copy._id;
  return copy;
}

async function run() {
  await mongoose.connect(uri, options);
  console.log("Connected to MongoDB");

  const adminEmail = (process.env.ADMIN_EMAIL || "admin@darbarekhaas.pk")
    .toLowerCase()
    .trim();
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin@12345";
  const adminName = process.env.ADMIN_NAME || "M. Sohail";
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  const existingAdmin = await Admin.findOne({ email: adminEmail }).lean();
  if (existingAdmin) {
    await Admin.updateOne(
      { email: adminEmail },
      { $set: { name: adminName, passwordHash } }
    );
    console.log(`Admin user updated: ${adminEmail}`);
  } else {
    await Admin.create({ name: adminName, email: adminEmail, passwordHash });
    console.log(`Admin user created: ${adminEmail}`);
  }

  const settingsResult = await Setting.updateOne(
    { key: "site" },
    { $setOnInsert: { key: "site", data: defaultSettings } },
    { upsert: true }
  );
  if (settingsResult.upsertedCount) console.log("Seeded site settings");

  const contentResult = await Content.updateOne(
    { key: "home" },
    { $setOnInsert: { key: "home", data: defaultContent } },
    { upsert: true }
  );
  if (contentResult.upsertedCount) console.log("Seeded home content");

  if ((await MenuCategory.countDocuments()) === 0) {
    const idMap = new Map();
    const categoryDocs = defaultMenu.categories.map((category) => {
      const newId = new mongoose.Types.ObjectId();
      idMap.set(category._id, newId);
      return { _id: newId, ...stripId(category) };
    });
    await MenuCategory.insertMany(categoryDocs);
    const itemDocs = defaultMenu.items.map((item) => ({
      ...stripId(item),
      category: idMap.get(item.categoryId),
    }));
    await MenuItem.insertMany(itemDocs);
    console.log(
      `Seeded menu: ${categoryDocs.length} categories, ${itemDocs.length} items`
    );
  } else {
    console.log("Menu categories already exist, skipping menu seed");
  }

  if ((await Service.countDocuments()) === 0) {
    await Service.insertMany(defaultServices.map(stripId));
    console.log(`Seeded ${defaultServices.length} services`);
  } else {
    console.log("Services already exist, skipping service seed");
  }

  if ((await GalleryImage.countDocuments()) === 0) {
    await GalleryImage.insertMany(defaultGallery.map(stripId));
    console.log(`Seeded ${defaultGallery.length} gallery images`);
  } else {
    console.log("Gallery already exists, skipping gallery seed");
  }

  if ((await Testimonial.countDocuments()) === 0) {
    await Testimonial.insertMany(defaultTestimonials.map(stripId));
    console.log(`Seeded ${defaultTestimonials.length} sample testimonials`);
  } else {
    console.log("Testimonials already exist, skipping testimonial seed");
  }

  console.log("\nSeed complete.");
  if (!existingAdmin && !process.env.ADMIN_PASSWORD) {
    console.log(
      "Default admin login -> email: admin@darbarekhaas.pk | password: Admin@12345 (change it in .env.local and re-run seed or from admin settings)"
    );
  }

  await mongoose.disconnect();
}

run().catch(async (error) => {
  console.error("Seed failed:", error);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});

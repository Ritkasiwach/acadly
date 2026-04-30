const mongoose = require("mongoose");
const Category = require("./server/models/Category");
require("dotenv").config({ path: "./server/.env" });

async function seedCategories() {
  try {
    await mongoose.connect(process.env.MONGODB_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    const categories = [
      { name: "Python", description: "Learn Python from scratch." },
      { name: "Web Development", description: "Master HTML, CSS, and JS." },
      { name: "Android Development", description: "Build amazing mobile apps." },
    ];

    for (const cat of categories) {
      const existing = await Category.findOne({ name: cat.name });
      if (!existing) {
        await Category.create(cat);
        console.log(`Created category: ${cat.name}`);
      } else {
        console.log(`Category already exists: ${cat.name}`);
      }
    }

    console.log("Seeding complete!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding categories:", error);
    process.exit(1);
  }
}

seedCategories();

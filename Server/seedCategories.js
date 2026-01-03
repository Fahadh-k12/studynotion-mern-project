const mongoose = require("mongoose");
const Category = require("./models/Category");
const dotenv = require("dotenv");
dotenv.config();

const dbConnect = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("DB Connected Successfully");
    } catch (error) {
        console.log("DB Connection Failed");
        console.error(error);
        process.exit(1);
    }
};

const seedCategories = async () => {
    const categories = [
        { name: "Web Dev", description: "All about Frontend and Backend Development" },
        { name: "Python", description: "Learn Python from scratch" },
        { name: "Android", description: "Build Android Apps" },
        { name: "Machine Learning", description: "AI & ML courses" },
        { name: "Data Science", description: "Data Analysis and Science" },
        { name: "Design", description: "UI/UX and Graphic Design" },
    ];

    try {
        await dbConnect();

        // Optional: Clear existing categories to avoid duplicates
        // await Category.deleteMany({}); 

        for (const cat of categories) {
            const existing = await Category.findOne({ name: cat.name });
            if (!existing) {
                await Category.create(cat);
                console.log(`Created category: ${cat.name}`);
            } else {
                console.log(`Category already exists: ${cat.name}`);
            }
        }
        console.log("Seeding Completed");
        process.exit(0);
    } catch (error) {
        console.error("Error seeding categories:", error);
        process.exit(1);
    }
};

seedCategories();

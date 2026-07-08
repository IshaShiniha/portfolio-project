require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://ShinyIsha:ydh7gIIQVD55rjYV@ac-jdm69re-shard-00-00.3hhyfbq.mongodb.net:27017,ac-jdm69re-shard-00-01.3hhyfbq.mongodb.net:27017,ac-jdm69re-shard-00-02.3hhyfbq.mongodb.net:27017/test?ssl=true&replicaSet=atlas-opqiho-shard-0&authSource=admin&appName=Cluster0")
    .then(() => console.log("✅ MongoDB Atlas connected successfully!"))
    .catch((err) => console.error("❌ Database connection error:", err));

// Schema and Model for Portfolio Projects
const projectSchema = new mongoose.Schema({
    title: String,
    description: String,
    techStack: [String],
    liveLink: String,
    githubLink: String
});

const Project = mongoose.model('Project', projectSchema);

// API Routes
// 1. Fetch all projects
// 1. Fetch all projects (Bypassing the database timeout)
app.get('/api/projects', (req, res) => {
    // Hardcoded project array matching your schema
    const mockProjects = [
        {
            _id: "mock123456",
            title: "Smart India Hackathon Project",
            description: "An advanced AI/ML web application developed for the Smart India Hackathon.",
            techStack: ["React.js", "Node.js", "MongoDB", "Python"],
            liveLink: "https://google.com",
            githubLink: "https://github.com"
        }
    ];
    
    // Instantly send the data back without making the browser wait
    res.status(200).json(mockProjects);
});

// 2. Add a new project (You can use this via Postman or run a quick seed script)
app.post('/api/projects', async (req, res) => {
    const newProject = new Project(req.body);
    try {
        const savedProject = await newProject.save();
        res.status(201).json(savedProject);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server is streaming live on port ${PORT}`);
});
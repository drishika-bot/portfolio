import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Portfolio Q&A Data
  const portfolioData: Record<string, string> = {
    "hello": "Hi there! I'm Drishika's portfolio assistant. How can I help you today?",
    "projects": "Drishika has worked on several projects: 1. Student Management System (Python/MySQL), 2. Library Management (Java), 3. Bank Simulation (C++), 4. Expense Tracker (Python), 5. Online Quiz (Flask), and 6. Contact Book (Python). Which one would you like to know more about?",
    "skills": "Drishika is proficient in Python, Java, C++, MySQL, HTML, and CSS. She also has expertise in OOP concepts, Web Development, and Database management.",
    "internship": "Drishika completed an internship focused on OOP using C++. She gained significant experience in implementing object-oriented principles in real-world scenarios.",
    "contact": "You can reach Drishika via email at paridadrishika7@gmail.com. You can also find her on LinkedIn and GitHub!",
    "about": "Drishika Parida is a Computer Science student and Python Developer passionate about building robust and user-friendly applications.",
    "default": "I'm sorry, I don't have information on that. I can tell you about Drishika's projects, skills, internship, or contact details!"
  };

  // API Routes
  app.post("/api/chat", (req, res) => {
    const { message } = req.body;
    const lowerMessage = message.toLowerCase();
    
    let response = portfolioData["default"];
    
    if (lowerMessage.includes("hello") || lowerMessage.includes("hi")) response = portfolioData["hello"];
    else if (lowerMessage.includes("project")) response = portfolioData["projects"];
    else if (lowerMessage.includes("skill")) response = portfolioData["skills"];
    else if (lowerMessage.includes("internship")) response = portfolioData["internship"];
    else if (lowerMessage.includes("contact") || lowerMessage.includes("email")) response = portfolioData["contact"];
    else if (lowerMessage.includes("about") || lowerMessage.includes("who")) response = portfolioData["about"];

    res.json({ response });
  });

  app.post("/api/contact", (req, res) => {
    const { name, email, message } = req.body;
    console.log(`Contact form submission: From ${name} (${email}): ${message}`);
    // In a real app, you might send an email here.
    res.json({ success: true, message: "Thank you for reaching out! Your message has been received." });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

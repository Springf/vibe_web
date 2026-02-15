const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Placeholder data for the talks
const talks = [
  {
    id: 1,
    title: "Scaling Microservices with Rust",
    speakers: ["Alex Rivera"],
    category: ["Backend", "Rust"],
    startTime: "10:00 AM",
    endTime: "11:00 AM",
    duration: "1 hour",
    description: "Deep dive into how Rust can be used to build high-performance, safe, and scalable microservices in a modern cloud environment."
  },
  {
    id: 2,
    title: "The Future of WebAssembly",
    speakers: ["Jordan Smith", "Sarah Chen"],
    category: ["Wasm", "Performance"],
    startTime: "11:10 AM",
    endTime: "12:10 PM",
    duration: "1 hour",
    description: "Exploring the next frontier of web performance and how WebAssembly is moving beyond the browser to edge computing and server-side applications."
  },
  {
    id: 3,
    title: "AI-Driven UX: Beyond Chatbots",
    speakers: ["Morgan Lee"],
    category: ["AI", "UX", "Design"],
    startTime: "12:20 PM",
    endTime: "01:20 PM",
    duration: "1 hour",
    description: "How to integrate machine learning models into your user interface to create proactive and personalized experiences that delight users."
  },
  {
    id: 4,
    title: "Lunch Break",
    speakers: [],
    category: ["Social"],
    startTime: "01:20 PM",
    endTime: "02:20 PM",
    duration: "1 hour",
    description: "Enjoy a catered lunch and network with other attendees.",
    isBreak: true
  },
  {
    id: 5,
    title: "Next-Gen CSS: Container Queries and Beyond",
    speakers: ["Taylor Reed"],
    category: ["CSS", "Frontend"],
    startTime: "02:20 PM",
    endTime: "03:20 PM",
    duration: "1 hour",
    description: "A practical look at the newest CSS features like Container Queries, :has() selector, and modern color spaces that are changing how we build responsive layouts."
  },
  {
    id: 6,
    title: "Building Resilient Distributed Systems",
    speakers: ["Casey Wright"],
    category: ["Cloud", "SRE"],
    startTime: "03:30 PM",
    endTime: "04:30 PM",
    duration: "1 hour",
    description: "Learn the patterns and practices for building systems that can withstand failures, from circuit breakers to eventual consistency in global architectures."
  },
  {
    id: 7,
    title: "Quantum Computing for Web Developers",
    speakers: ["Dr. Sam Thorne"],
    category: ["Quantum", "Future"],
    startTime: "04:40 PM",
    endTime: "05:40 PM",
    duration: "1 hour",
    description: "An accessible introduction to quantum concepts and why web developers should care about the coming quantum revolution in cryptography and optimization."
  }
];

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint to get the schedule
app.get('/api/talks', (req, res) => {
  res.json(talks);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const projectData = {
  profile: {
    name: 'Your Name',
    title: 'Frontend Developer',
    description: 'A responsive portfolio landing page built with modern web technologies.',
    email: 'hello@example.com'
  },
  projects: [
    {
      id: 1,
      title: 'Portfolio Landing Page',
      description: 'A clean, responsive landing page with animated sections and contact support.',
      tools: ['HTML', 'CSS', 'JavaScript']
    },
    {
      id: 2,
      title: 'Project Showcase',
      description: 'A project gallery API endpoint for dynamically loading portfolio items.',
      tools: ['Node.js', 'Express']
    }
  ],
  skills: ['Responsive Design', 'Accessible UI', 'REST API', 'JavaScript']
};

const contactSubmissions = [];

app.get('/api/status', (req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

app.get('/api/portfolio', (req, res) => {
  res.json(projectData);
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      error: 'name, email, and message are required'
    });
  }

  const submission = {
    id: contactSubmissions.length + 1,
    name,
    email,
    message,
    receivedAt: new Date().toISOString()
  };

  contactSubmissions.push(submission);

  res.status(201).json({
    message: 'Contact request received successfully',
    submission
  });
});

app.get('/api/contacts', (req, res) => {
  res.json({
    count: contactSubmissions.length,
    contacts: contactSubmissions
  });
});

const frontendDir = path.join(__dirname, '..', 'FRONTEND');
const frontendIndex = path.join(frontendDir, 'index.html');

if (fs.existsSync(frontendDir)) {
  app.use(express.static(frontendDir));
}

if (fs.existsSync(frontendIndex)) {
  app.get('*', (req, res) => {
    res.sendFile(frontendIndex);
  });
}

app.listen(port, () => {
  console.log(`Portfolio backend listening on http://localhost:${port}`);
});

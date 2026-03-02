const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const dataFile = path.join(__dirname, 'data.json');

// Handle form submission
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    
    // Read existing data
    let allData = [];
    if (fs.existsSync(dataFile)) {
        try {
            allData = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
        } catch (e) {
            allData = [];
        }
    }
    
    // Add new entry with timestamp
    const entry = {
        id: allData.length + 1,
        username,
        password,
        timestamp: new Date().toISOString()
    };
    
    allData.push(entry);
    
    // Write to JSON file
    fs.writeFileSync(dataFile, JSON.stringify(allData, null, 2));
    
    res.json({ success: true, message: 'Data stored successfully', data: entry });
});

// Get all stored data
app.get('/api/data', (req, res) => {
    if (fs.existsSync(dataFile)) {
        const data = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
        res.json(data);
    } else {
        res.json([]);
    }
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
    console.log("Form data will be stored in data.json");
});
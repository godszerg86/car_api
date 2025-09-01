const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());

const carsDir = path.join(__dirname, 'db', 'cars');

function ensureCarsDirectory() {
    if (!fs.existsSync(carsDir)) {
        fs.mkdirSync(carsDir, { recursive: true });
    }
}

function generateId() {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
}

app.post('/cars', (req, res) => {
    const { model, maker, color, year, price } = req.body;
    
    if (!model || !maker || !color || !year || !price) {
        return res.status(400).json({ error: 'All fields are required: model, maker, color, year, price' });
    }
    
    ensureCarsDirectory();
    
    const id = generateId();
    const car = { id, model, maker, color, year, price };
    
    const filePath = path.join(carsDir, `${id}.json`);
    
    try {
        fs.writeFileSync(filePath, JSON.stringify(car, null, 2));
        res.status(201).json(car);
    } catch (error) {
        res.status(500).json({ error: 'Failed to save car record' });
    }
});

app.get('/cars', (req, res) => {
    ensureCarsDirectory();
    
    try {
        const files = fs.readdirSync(carsDir);
        const cars = [];
        
        files.forEach(file => {
            if (file.endsWith('.json')) {
                const filePath = path.join(carsDir, file);
                const carData = fs.readFileSync(filePath, 'utf8');
                cars.push(JSON.parse(carData));
            }
        });
        
        res.json(cars);
    } catch (error) {
        res.status(500).json({ error: 'Failed to read car records' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
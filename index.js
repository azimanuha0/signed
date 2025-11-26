const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const app = express();

// Middleware to enable CORS
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.post('/recipes/signed', (req, res) => {
    try{
        const { recipeName, ingredients, instructions } = req.body;
        if (!recipeName || !ingredients || !instructions) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const recipe = {
            recipeName,
            ingredients,
            instructions,
            createdAt: new Date().toISOString()
        };
        app.get(recipeName, (req, res) => {
            res.json(recipe);
        }
        );

        const filePath = path.join(__dirname, `${recipeName}.json`);
        fs.writeFileSync(filePath, JSON.stringify(recipe, null, 2));
        res.status(201).json({ message: 'Recipe saved successfully', recipe });
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
});
app.get('/', (req, res) => {
    res.send('Recipe API is running');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});  
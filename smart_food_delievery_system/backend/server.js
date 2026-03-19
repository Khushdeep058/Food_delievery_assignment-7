const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let cart = { items: [], restaurantId: null };


const menuData = {
    1: { id: 1, name: "Dominos", category: "Pizza & Sides", items: ["Margherita Pizza", "Peppy Paneer", "Farmhouse Pizza", "Veg Extravaganza", "Garlic Breadsticks", "Stuffed Garlic Bread", "Indi Chicken Tikka", "Chicken Dominator", "Choco Lava Cake"] },
    2: { id: 2, name: "Burger King", category: "Burgers & Fries", items: ["Veg Whopper", "Chicken Whopper", "Crispy Veg Burger", "BK Veggie", "Peri Peri Fries"] },
    3: { id: 3, name: "The Oberoi Grand", category: "Fine Dining", items: ["Dum Pukht Biryani", "Kundan Kaliyan", "Subz Miloni", "Dal Oberoi", "Paneer Lababdar"] },
    4: { id: 4, name: "Dhaba Estd 1986", category: "North Indian", items: ["Balti Meat", "Amritsari Kulcha", "Tandoori Chicken Full", "Kadai Paneer", "Dhaba Dal"] },
    5: { id: 5, name: "Haldiram's", category: "Sweets & Snacks", items: ["Raj Kachori", "Chole Bhature", "Pav Bhaji", "Kaju Katli 250g", "Rasgulla (1kg)", "Dhokla Plate", "Samosa 2pc"] }
};

const imageMap = {
  1: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Dominos_pizza_logo.svg/1200px-Dominos_pizza_logo.svg.png",
  2: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Burger_King_2020.svg/1200px-Burger_King_2020.svg.png",
  3: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/The_Oberoi_Grand%2C_Kolkata.jpg/1200px-The_Oberoi_Grand%2C_Kolkata.jpg",
  4: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
  5: "https://upload.wikimedia.org/wikipedia/en/thumb/8/87/Haldiram%27s_Logo.svg/1200px-Haldiram%27s_Logo.svg.png"
};

app.get('/api/cart', (req, res) => res.json(cart));
app.post('/api/cart/add', (req, res) => {
    const { item, restaurantId, force } = req.body;
    if (cart.items.length > 0 && cart.restaurantId !== restaurantId && !force) {
        return res.status(409).json({ message: "Conflict: One restaurant at a time." });
    }
    if (force) cart = { items: [], restaurantId: null };
    const existing = cart.items.find(i => i.id === item.id);
    if (existing) existing.qty += 1; else cart.items.push({ ...item, qty: 1 });
    cart.restaurantId = restaurantId;
    res.json(cart);
});

app.post('/api/cart/update', (req, res) => {
    const { itemId, delta } = req.body;
    const item = cart.items.find(i => i.id === itemId);
    if (item) {
        item.qty = Math.max(0, item.qty + delta);
        if (item.qty === 0) cart.items = cart.items.filter(i => i.id !== itemId);
    }
    if (cart.items.length === 0) cart.restaurantId = null;
    res.json(cart);
});

app.get('/api/search', (req, res) => {
    const query = req.query.q ? req.query.q.toLowerCase() : '';
    const results = Object.values(menuData)
        .filter(rest => 
            rest.name.toLowerCase().includes(query) || 
            rest.category.toLowerCase().includes(query) || 
            rest.items.some(i => i.toLowerCase().includes(query))
        )
        .map(rest => ({ ...rest, image: imageMap[rest.id] }));
    res.json(results);
});

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));

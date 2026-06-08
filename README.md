# Shopping Cart App

A full-stack shopping cart application built with **React + Vite** (frontend) and **Node.js + Express** (backend).

# features
- View all items in the cart
- Add a new item (name + price) via a modal form
- Edit any existing item inline
- Remove items from the cart
- Running total shown at the bottom



## Getting Started

### 1. Start the backend
cd server
npm install
npm start

Server runs on `http://localhost:5001`

### 2. Start the frontend

Open a new terminal:


cd client
npm install
npm run dev


Frontend runs on `http://localhost:3000`

### 3. Open the app

Visit `http://localhost:3000` in your browser.

## API Endpoints

| Method | Endpoint         | Description        |
|--------|------------------|--------------------|
| GET    | /api/items       | Get all items      |
| POST   | /api/items       | Add a new item     |
| PUT    | /api/items/:id   | Edit an item       |
| DELETE | /api/items/:id   | Remove an item     |

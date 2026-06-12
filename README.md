# Brew Theory Storefront ☕

## Premium Coffee-Themed Shopping Cart Web Application

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Jest](https://img.shields.io/badge/Jest-C21325?logo=jest&logoColor=white)

---

# Introduction

Brew Theory Storefront is a modern, premium shopping cart web application built using HTML, CSS, JavaScript, and Jest.

The project simulates a luxury coffee storefront experience where users can browse curated coffee products, dynamically manage their shopping cart, and complete checkout interactions in real time.

Unlike basic CRUD-style frontend projects, this system focuses on:

- scalable frontend architecture
- dynamic DOM rendering
- state-driven cart management
- clean UI/UX engineering
- functional decomposition
- automated testing and validation
- responsive modern interface design

The project was designed to combine both software engineering fundamentals and polished product-oriented frontend development while maintaining clean code quality and modular architecture.

---

# Project Purpose

The purpose of this project is to:

- Build a fully functional shopping cart system using vanilla JavaScript
- Implement real-time cart state management
- Practice modular frontend architecture
- Develop dynamic UI rendering using DOM manipulation
- Simulate real-world ecommerce cart behavior
- Create a premium modern storefront experience
- Apply frontend engineering best practices
- Validate business logic using automated testing

This project intentionally focuses on frontend architecture and interaction logic without relying on external frontend frameworks.

---

# Technologies Used

## Frontend
- HTML5
- CSS3
- JavaScript (ES6)

## Testing
- Jest

## Development Environment
- Node.js
- npm
- VS Code
- Live Server

---

# Project Architecture

The application follows a modular frontend structure separating:

- UI rendering
- business logic
- cart state management
- event handling
- testing

This enables:

- cleaner debugging
- maintainability
- scalability
- easier feature extension

---

# Project Structure

```bash
brew-theory-storefront/
│
├── src/
│   ├── index.html
│   │
│   └── assets/
│       ├── script.js
│       ├── front.js
│       └── style.css
│
├── tests/
│   └── script.test.js
│
├── package.json
├── package-lock.json
└── README.md
```

---

# What Was Implemented

## 1. Product Data Architecture

A structured product array was created where every product maintains:

- unique product identity
- pricing
- image references
- quantity tracking

The architecture ensures scalable product rendering and cart interaction handling.

---

## 2. Cart State Management

The cart system was implemented entirely using JavaScript arrays and object manipulation.

The system dynamically:

- tracks cart state
- updates quantities
- calculates totals
- synchronizes UI rendering

without page refreshes.

---

## 3. Dynamic DOM Rendering

The UI updates in real time based on cart interactions.

This includes:

- cart rendering
- total updates
- receipt generation
- quantity synchronization
- conditional rendering

The interface is fully driven by JavaScript state updates.

---

## 4. Checkout Logic

A complete checkout workflow was implemented to simulate:

- cart total calculation
- payment handling
- remaining balance computation
- change return system

---

## 5. Responsive Premium UI

The frontend interface was redesigned into a premium storefront experience featuring:

- cinematic hero section
- luxury coffee branding
- modern product cards
- glassmorphism checkout panel
- responsive layout structure
- refined typography system

---

## 6. Automated Testing

Jest was used to validate:

- cart insertion
- quantity updates
- cart removal
- cart total calculations
- payment calculations

ensuring business logic reliability and functional correctness.

---

# Core Features

## Product System

- Dynamically rendered coffee products
- Premium product cards
- Product images, pricing, and cart interactions
- Responsive product grid layout

Each product contains:

- name
- price
- quantity
- productId
- image

---

## Shopping Cart Functionality

The application supports complete cart management including:

### addProductToCart(productId)

- Adds a product to cart
- Increases quantity if already present

### increaseQuantity(productId)

- Increases product quantity dynamically

### decreaseQuantity(productId)

- Decreases quantity
- Removes product if quantity reaches zero

### removeProductFromCart(productId)

- Removes item completely from cart

---

## Checkout System

### cartTotal()

- Calculates total cart value dynamically

### pay(amount)

- Simulates payment handling
- Returns remaining balance or change

### Receipt System

- Dynamically updates payment information
- Displays remaining balance
- Displays returned cash

---

# Functionalities Supported

## Storefront

- Browse products
- View pricing
- Add items to cart

---

## Cart

- Increase quantity
- Decrease quantity
- Remove products
- Dynamic total updates

---

## Checkout

- Enter payment amount
- Generate receipt
- Calculate remaining balance
- Return excess amount

---

# UI / UX Design Philosophy

The interface was designed with a luxury café-inspired aesthetic focused on:

- minimalism
- clean composition
- cinematic visuals
- premium typography
- soft shadows and glassmorphism
- warm coffee-inspired color palette
- smooth interactions and hover effects

The goal was to move beyond a traditional student assignment and create a portfolio-quality frontend application.

---

# How to Run the Project

## 1. Clone Repository

```bash
git clone https://github.com/nishit-05/brew-theory-storefront.git
```

---

## 2. Navigate Into Project

```bash
cd brew-theory-storefront
```

---

## 3. Install Dependencies

```bash
npm install
```

---

## 4. Start Development Server

```bash
npm run start
```

---

## 5. Run Tests

```bash
npm test
```

---

# Engineering Focus Areas

This project emphasizes:

- DOM manipulation
- state-driven UI rendering
- functional decomposition
- frontend architecture
- event-driven programming
- code modularity
- UI/UX refinement
- automated testing

---

# Key Learning Outcomes

This project strengthened understanding of:

- JavaScript fundamentals
- array and object manipulation
- DOM API
- event listeners
- dynamic rendering
- cart state management
- frontend project structuring
- responsive web design
- UI engineering
- unit testing with Jest
- debugging large frontend flows

---

# Future Improvements

Potential future enhancements include:

- Product search and filtering
- Category-based sorting
- Authentication system
- Persistent cart storage
- Backend/database integration
- Payment gateway integration
- Order history
- Currency conversion
- Dark mode support
- Full ecommerce backend

---

# Final Notes

This project was built from scratch with a strong focus on both:

- frontend engineering quality
- premium product-oriented design

The implementation prioritizes:

- maintainability
- readability
- scalability
- clean UI interactions
- modular business logic

while remaining framework-independent.

---

# License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

# Author

**Nishit Dongre**  
B.Tech in Electrical and Computer Engineering

[LinkedIn](https://www.linkedin.com/in/nishitdongre/) • [Email](mailto:nishitdongre@gmail.com)

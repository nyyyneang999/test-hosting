# NOVA Store — Frontend e-commerce practice project

A beginner-friendly storefront built with **HTML, CSS, and vanilla JavaScript**.

## Features

- Responsive storefront layout
- Product cards generated from a JavaScript array
- Search products by name, category, or description
- Filter by category
- Sort by price or product name
- Add products to the cart
- Increase/decrease quantities and remove items
- Automatic subtotal and cart count
- Cart saved in browser `localStorage`
- Demo checkout message (no real payment processing)

## Run the project

1. Download and extract the project folder.
2. Open the folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the **Live Server** extension in VS Code.
4. Make sure you have an internet connection to load the Google Font and product photos.

There is no build step and no package installation required.

## Project structure

```text
nova-store/
├── index.html   # Page structure and interface elements
├── style.css    # Layout, colors, responsive styles, and animations
├── script.js    # Product data, app state, search, filters, cart, and events
└── README.md    # Setup instructions and learning guide
```

## Understand the build workflow

1. **Plan:** define the customer, product categories, and features.
2. **Structure:** write semantic HTML and add IDs/classes for elements JavaScript needs.
3. **Style:** build the desktop layout, then adapt it for smaller screens with media queries.
4. **Data:** store demo product information in the `products` array in `script.js`.
5. **Render:** use `renderProducts()` to turn product data into product cards.
6. **Interact:** listen for search, category, sort, add-to-cart, and quantity events.
7. **Persist:** save the cart to `localStorage`, then restore it when the page loads.
8. **Test:** try empty search results, each category, multiple cart items, refresh, and mobile width.
9. **Publish:** push the folder to GitHub and import the repository into Vercel.

## Important limitations

This is a **frontend learning demo**, not a production-ready online shop. Product data is hard-coded, the cart is stored only in the current browser, and checkout does not process orders or payments. A real store needs a backend/database, server-side validation, secure authentication where needed, and a trusted payment provider.

## Suggested practice tasks

1. Change the store name and colors.
2. Add a ninth product to the `products` array.
3. Add a new category and filter button.
4. Add a clear-cart button.
5. Display a small cart badge when an item is added.
6. Push the finished project to GitHub and deploy it to Vercel.

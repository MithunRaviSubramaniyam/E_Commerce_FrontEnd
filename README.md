# E-Commerce Shopping Cart

This project is a React-based e-commerce shopping cart application built with TypeScript. It allows users to browse products, filter items by size, add products to the cart, view cart quantity, calculate subtotal, and continue to checkout. The application is designed as a simple online shopping interface with product listing and cart management features.

The frontend is developed using React, TypeScript, Styled Components, and React Context API. Product data is loaded from a local JSON file during development and from Firebase in production. The app includes reusable components such as product cards, filters, cart drawer, loader, checkbox controls, and layout components.

The main features of this project include displaying a list of products, filtering products by available sizes, adding and removing products from the cart, showing total product quantity, calculating subtotal price, showing installment information, and redirecting users to a checkout page. The cart opens as a side panel and updates automatically when products are added or removed.

The project also includes a separate authentication system inside the `auth-system` folder. This backend uses Node.js, Express, MongoDB, Mongoose, CORS, and dotenv. It contains signup and login routes where users can register and log in using email and password. MongoDB is used to store user details.

The main frontend files are located inside the `src` folder. The `components` folder contains UI sections such as Products, Cart, Filter, Loader, App, Github, and Recruiter. The `contexts` folder manages cart state and product state using React Context. The `services` folder handles product data loading, and the `static/json/products.json` file contains sample product data.

To run the frontend project, first install the dependencies using `npm install`. After installation, start the React development server using `npm start`. The application will open in the browser and display the product catalog with cart functionality.

To run the authentication backend, go to the `auth-system` folder, install dependencies using `npm install`, create a `.env` file with your MongoDB connection string, and start the server using `node server.js`. The backend runs on port `5000` by default.

The project also includes testing support using React Testing Library and Jest. Tests are available for components and utility functions. You can run the test suite using `npm test`. The project also supports production builds using `npm run build` and Firebase deployment using `npm run deploy`.

Before pushing this project to GitHub, make sure to remove sensitive data, add a proper `.env.example` file for backend configuration, and avoid committing generated folders such as `node_modules`. You can also improve the project by connecting the checkout page to a real payment system, encrypting passwords in the auth backend, adding user sessions with JWT, improving product search, and adding order history.

Developed by Mithun Ravi.

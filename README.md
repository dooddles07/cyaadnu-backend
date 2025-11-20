# CYA ADNU E-COMMERCE WEBSITE
## Christ's Youth in Action - Official Merchandise Store

A full-stack MERN (MongoDB, Express, React, Node.js) e-commerce platform for CYA ADNU to sell merchandise and products online.

![CYA ADNU](https://via.placeholder.com/800x200?text=CYA+ADNU+E-Commerce)

## Features

### User Features
- **Authentication & Authorization**: Secure user registration and login with JWT
- **Product Browsing**: View all products with search and category filtering
- **Product Details**: Detailed product pages with images, descriptions, sizes, and colors
- **Shopping Cart**: Add, update, and remove items from cart
- **Checkout System**: Complete order placement with shipping address
- **Order Tracking**: View order history and track order status
- **User Profile**: Update personal information and shipping address

### Admin Features
- **Admin Dashboard**: Overview of products, orders, and statistics
- **Product Management**: Create, edit, and delete products
- **Order Management**: View all orders and update order status
- **Inventory Control**: Manage stock levels and product availability

### Design Features
- **CYA Branding**: Integrated CYA logo and color scheme (Blue, White, Gold)
- **Responsive Design**: Mobile-friendly interface that works on all devices
- **Modern UI**: Clean and professional design with smooth animations
- **Intuitive Navigation**: Easy-to-use interface for customers

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing

### Frontend
- **React** - UI library
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Icons** - Icon library
- **React Toastify** - Notifications

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory:
```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/cya-ecommerce
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=30d
```

3. Start the backend server:
```bash
npm run server
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

### Run Both Concurrently

From the root directory:
```bash
npm run dev
```

This will start both the backend and frontend servers simultaneously.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Products
- `GET /api/products` - Get all products (with optional filters)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Cart
- `GET /api/cart` - Get user cart (Protected)
- `POST /api/cart` - Add item to cart (Protected)
- `PUT /api/cart/:itemId` - Update cart item (Protected)
- `DELETE /api/cart/:itemId` - Remove item from cart (Protected)
- `DELETE /api/cart` - Clear cart (Protected)

### Orders
- `POST /api/orders` - Create order (Protected)
- `GET /api/orders/myorders` - Get user orders (Protected)
- `GET /api/orders/:id` - Get single order (Protected)
- `GET /api/orders` - Get all orders (Admin only)
- `PUT /api/orders/:id` - Update order status (Admin only)

### Users
- `PUT /api/users/profile` - Update user profile (Protected)
- `GET /api/users` - Get all users (Admin only)

## Database Models

### User
- name, email, password (hashed)
- role (user/admin)
- address, phone
- timestamps

### Product
- name, description, price
- category, image, stock
- sizes, colors, featured
- rating, numReviews
- timestamps

### Cart
- user (reference to User)
- items (array of cart items)
- totalPrice
- timestamps

### Order
- user (reference to User)
- items (array of order items with price snapshot)
- shippingAddress
- paymentMethod, paymentStatus
- orderStatus (Processing, Confirmed, Shipped, Delivered, Cancelled)
- totalPrice
- timestamps

## Default Admin Account

To create an admin account, you can either:

1. Register normally and manually update the role in MongoDB:
```javascript
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

2. Or modify the User model to set default role as admin temporarily during registration

## Project Structure

```
CYA WEBSITE/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── cartController.js
│   │   ├── orderController.js
│   │   └── userController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── cartRoutes.js
│   │   ├── orderRoutes.js
│   │   └── userRoutes.js
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── Footer.js
│   │   │   ├── ProductCard.js
│   │   │   ├── PrivateRoute.js
│   │   │   └── AdminRoute.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Products.js
│   │   │   ├── ProductDetail.js
│   │   │   ├── Cart.js
│   │   │   ├── Checkout.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Profile.js
│   │   │   ├── Orders.js
│   │   │   └── AdminDashboard.js
│   │   ├── store/
│   │   │   ├── slices/
│   │   │   │   ├── authSlice.js
│   │   │   │   ├── productSlice.js
│   │   │   │   ├── cartSlice.js
│   │   │   │   └── orderSlice.js
│   │   │   └── store.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── .env
├── .gitignore
├── package.json
└── README.md
```

## Adding the CYA Logo

To add your actual CYA logo:

1. Place your logo image in `frontend/public/` directory (e.g., `cya-logo.png`)

2. Update the logo placeholder in these files:
   - `frontend/src/components/Navbar.js` (line ~20)
   - `frontend/src/components/Footer.js` (line ~15)
   - `frontend/src/pages/Home.js` (line ~50)

Replace the placeholder div with:
```jsx
<img src="/cya-logo.png" alt="CYA ADNU Logo" />
```

## Payment Integration

The current version supports:
- Cash on Delivery
- GCash (placeholder)
- Credit Card (placeholder)

To integrate actual payment processing:
1. **Stripe**: Add stripe package and create payment intent endpoints
2. **PayPal**: Integrate PayPal SDK
3. **GCash**: Use GCash API for Philippine payments

## Deployment

### Backend (Heroku, Railway, or Render)
1. Set environment variables
2. Deploy using git or platform CLI
3. Ensure MongoDB connection string is set

### Frontend (Vercel, Netlify)
1. Build the React app: `npm run build`
2. Deploy the `build` folder
3. Set API endpoint to deployed backend URL

### Database (MongoDB Atlas)
1. Create a free cluster
2. Get connection string
3. Update MONGO_URI in .env

## Future Enhancements

- [ ] Product reviews and ratings system
- [ ] Email notifications for orders
- [ ] Payment gateway integration
- [ ] Image upload for products
- [ ] Advanced search and filters
- [ ] Wishlist functionality
- [ ] Discount codes and promotions
- [ ] Sales analytics dashboard
- [ ] Multi-language support

## License

This project is created for CYA ADNU (Christ's Youth in Action - Ateneo de Naga University).

## Support

For questions or support, contact:
- Email: cya@adnu.edu.ph
- Website: [CYA ADNU Website]

---

**Built with ❤️ for CYA ADNU**

# Aura Café – Premium Full Stack MERN Restaurant Website

A modern, sophisticated full-stack MERN (MongoDB, Express, React, Node.js) application for a premium café/restaurant with reservation system, menu management, and admin dashboard.

## 🎨 Features

- **Premium UI/UX** - Luxury dark theme with gold accents, smooth animations using Framer Motion
- **Responsive Design** - Mobile-first approach using Tailwind CSS
- **User Features**:
  - Browse menu with category filtering
  - Gallery showcase
  - Testimonials carousel
  - Table reservation system
  - WhatsApp integration
  - Smooth scrolling navigation
  
- **Admin Features**:
  - Secure JWT authentication
  - Menu CRUD operations
  - Reservation management
  - Dashboard analytics
  
## 🛠 Tech Stack

### Frontend
- **React 19** - UI library
- **Vite 8** - Build tool & dev server
- **Tailwind CSS 3** - Utility-first CSS
- **Framer Motion** - Animation library
- **React Router v7** - Client-side routing
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **React Icons** - Icon library

### Backend
- **Node.js** - JavaScript runtime
- **Express 5** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose 9** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin requests
- **Morgan** - HTTP logging

## 📦 Installation

### Prerequisites
- Node.js (v16+)
- MongoDB Atlas account or local MongoDB
- npm or yarn

### Setup

1. **Clone and install dependencies**
```bash
# Install root dependencies
npm install

# Install client dependencies
cd client && npm install && cd ..

# Install server dependencies
cd server && npm install && cd ..
```

2. **Configure environment variables**

Create `server/.env`:
```
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/auracafe?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_key_32_characters_or_more
JWT_EXPIRE=7d
NODE_ENV=development
```

3. **Seed database** (one-time setup)
```bash
cd server
npm run seed
cd ..
```

This creates:
- Admin account: `admin@auracafe.com` / `admin123`
- 12 sample menu items

## 🚀 Running Locally

### Development Mode

**Terminal 1 - Backend Server**
```bash
cd server
npm run dev
# Runs on http://localhost:5000
# API available at http://localhost:5000/api
```

**Terminal 2 - Frontend Development Server**
```bash
cd client
npm run dev
# Runs on http://localhost:5173
```

The frontend is configured to proxy API calls to `localhost:5000`.

## 🔐 Security Checklist

Before production deployment:

- [ ] Replace `MONGO_URI` with real MongoDB Atlas credentials
- [ ] Generate strong `JWT_SECRET` (32+ random characters)
- [ ] Set `NODE_ENV=production`
- [ ] Enable HTTPS
- [ ] Configure CORS origins for your domain
- [ ] Use environment variable management (no .env in repo)
- [ ] Add rate limiting middleware
- [ ] Enable MongoDB access controls
- [ ] Add input validation and sanitization
- [ ] Enable CSRF protection

## 📱 API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `GET /api/auth/me` - Get current admin (protected)

### Menu
- `GET /api/menu` - Get all menu items
- `GET /api/menu?category=Coffee` - Filter by category
- `POST /api/menu` - Create item (protected)
- `PUT /api/menu/:id` - Update item (protected)
- `DELETE /api/menu/:id` - Delete item (protected)

### Reservations
- `POST /api/reservations` - Create reservation (public)
- `GET /api/reservations` - Get all reservations (protected)
- `PUT /api/reservations/:id/status` - Update status (protected)
- `DELETE /api/reservations/:id` - Delete reservation (protected)

## 🏗 Project Structure

```
cafe/
├── client/                    # React frontend (Vite)
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Menu.jsx
│   │   │   ├── Gallery.jsx
│   │   │   ├── Testimonials.jsx
│   │   │   ├── Reservation.jsx
│   │   │   └── ...
│   │   ├── pages/            # Page components
│   │   │   ├── Home.jsx
│   │   │   └── AdminLogin.jsx
│   │   ├── context/          # Auth context
│   │   ├── api/              # API configuration
│   │   ├── App.jsx           # Main app with routing
│   │   └── main.jsx          # Entry point
│   └── vite.config.js
│
├── server/                    # Express backend
│   ├── models/               # MongoDB schemas
│   │   ├── Admin.js
│   │   ├── MenuItem.js
│   │   └── Reservation.js
│   ├── routes/               # API routes
│   │   ├── authRoutes.js
│   │   ├── menuRoutes.js
│   │   └── reservationRoutes.js
│   ├── controllers/          # Business logic
│   ├── middleware/           # Custom middleware
│   ├── config/               # Database config
│   ├── utils/                # Utilities (seedAdmin.js)
│   ├── server.js             # Express app setup
│   └── package.json
│
└── package.json              # Root package.json
```

## 🧪 Testing

### Manual Testing Checklist

**Homepage**
- [ ] Navbar appears and scrolls smoothly
- [ ] Hero section with animations loads
- [ ] Menu filters work correctly
- [ ] Gallery displays masonry layout
- [ ] Testimonials carousel functions
- [ ] Reservation form validates properly
- [ ] Mobile menu toggle works
- [ ] Back-to-top button appears on scroll

**Admin Portal**
- [ ] Login with admin@auracafe.com / admin123
- [ ] Dashboard loads after login
- [ ] Can view reservations
- [ ] Can view/filter menu items
- [ ] Logout returns to homepage

**Database & API**
- [ ] MongoDB connection successful
- [ ] Menu items load from database
- [ ] Reservations save to database
- [ ] JWT authentication works
- [ ] Protected routes return 401 without token

## 📈 Performance Optimization

- Images use Unsplash CDN with optimization parameters
- Component lazy loading with React Router
- Skeleton loading states for data fetching
- Tailwind CSS purging enabled
- Vite code splitting enabled
- Smooth scroll behavior (CSS native)

## 🌐 Deployment

### Vercel (Frontend)
```bash
cd client
npm run build
# Deploy dist/ folder to Vercel
```

### Render (Backend)
```bash
cd server
# Set environment variables in Render dashboard
# Deploy repository to Render
```

### MongoDB Atlas
- Create cluster at https://cloud.mongodb.com
- Get connection string
- Add IP whitelist
- Update MONGO_URI in .env

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Express.js](https://expressjs.com)
- [MongoDB](https://docs.mongodb.com)
- [Vite](https://vite.dev)

## 🤝 Contributing

This is a portfolio project. Contributions welcome via pull requests.

## 📄 License

MIT License - feel free to use this project as a template.

## 👨‍💼 Author

Developed as a premium MERN stack demonstration project.

---

**Last Updated:** May 2026  
**Status:** Production Ready ✅

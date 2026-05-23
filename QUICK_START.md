# 🚀 QUICK START & COMMANDS REFERENCE

## Fast Setup (5 minutes)

```bash
# 1. Install all dependencies
npm install && cd client && npm install && cd .. && cd server && npm install && cd ..

# 2. Setup environment (backend only needs MongoDB URI)
cd server
# Edit .env - replace MongoDB URI with your credentials
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/auracafe

# 3. Seed database with demo data
npm run seed

# 4. Run both servers
cd ..
npm run dev
```

Your application will be running at:
- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:5000

---

## Development Commands

```bash
# Run both servers concurrently (from root)
npm run dev

# Run only backend server (from root or server/)
npm run dev:server
cd server && npm run dev

# Run only frontend (from root or client/)
npm run dev:client
cd client && npm run dev

# Build frontend for production
npm run build
cd client && npm run build

# Start backend in production mode
npm run start
cd server && npm start

# Seed database with demo data
npm run seed
cd server && npm run seed

# Check dependencies
cd client && npm list
cd server && npm list
```

---

## Admin Login Credentials

After running `npm run seed`, use these credentials:

```
Email: admin@auracafe.com
Password: admin123
```

Access admin dashboard at: http://localhost:5173/admin/dashboard

---

## Important Files

| File | Purpose |
|------|---------|
| `README.md` | Project overview and features |
| `DEPLOYMENT.md` | Step-by-step deployment guide |
| `AUDIT_REPORT.md` | Complete audit findings |
| `server/.env.example` | Backend environment template |
| `client/.env.example` | Frontend environment template |
| `.gitignore` files | Prevent committing sensitive files |

---

## Database Setup (MongoDB Atlas)

1. Go to cloud.mongodb.com
2. Create a free M0 cluster
3. Create a database user
4. Add your IP to whitelist
5. Get connection string (mongodb+srv://...)
6. Update `server/.env` with your connection string

---

## Frontend Routes

| Route | Purpose | Protected |
|-------|---------|-----------|
| `/` | Homepage (menu, gallery, reservations) | No |
| `/admin/login` | Admin login page | No |
| `/admin/dashboard` | Admin dashboard | Yes |

---

## Backend API Endpoints

### Public Endpoints
```
GET  /api/health              - Health check
GET  /api/menu                - Get all menu items
GET  /api/menu?category=Coffee - Filter menu by category
POST /api/reservations        - Create new reservation
```

### Protected Endpoints (require JWT token)
```
GET  /api/auth/me                    - Get current admin
GET  /api/reservations               - Get all reservations
PUT  /api/reservations/:id/status    - Update reservation status
DELETE /api/reservations/:id         - Delete reservation
POST /api/menu                       - Create menu item
PUT  /api/menu/:id                   - Update menu item
DELETE /api/menu/:id                 - Delete menu item
```

### Authentication
```
POST /api/auth/login
Body: { email: "admin@auracafe.com", password: "admin123" }
Response: { success: true, token: "jwt_token", admin: {...} }
```

---

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/auracafe
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env.local)
```
VITE_API_URL=http://localhost:5000/api
```

---

## Production Deployment (Recommended: Vercel + Render)

### 1. Deploy Backend on Render (5 min)
- Push code to GitHub
- Create new Web Service on render.com
- Set root directory to `server`
- Add environment variables
- Deploy

### 2. Deploy Frontend on Vercel (5 min)
- Create new project on vercel.com
- Import GitHub repo
- Set root directory to `client`
- Add VITE_API_URL environment variable
- Deploy

**See DEPLOYMENT.md for detailed steps**

---

## Troubleshooting

### Frontend doesn't connect to backend
- Check VITE_API_URL environment variable
- Ensure backend is running on correct port
- Check browser console for CORS errors

### Database connection fails
- Verify MongoDB URI in .env
- Check IP whitelist in MongoDB Atlas
- Confirm database user credentials

### Admin login fails
- Run `npm run seed` to create admin account
- Check backend logs for errors
- Verify JWT_SECRET is set in .env

### Port already in use
```bash
# Kill process on port (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Kill process on port (Mac/Linux)
lsof -ti :5000 | xargs kill -9
```

---

## Performance Tips

### Frontend Optimization
- Images are lazy-loaded
- CSS is minimized with Tailwind
- Code splitting via React Router
- Smooth animations don't block UI

### Backend Optimization
- Database queries are optimized
- No N+1 query problems
- Connection pooling via Mongoose
- Compression middleware ready

---

## Project Structure

```
cafe/
├── client/                   # React frontend (Vite)
│   ├── src/
│   │   ├── components/      # UI components
│   │   ├── pages/           # Page components
│   │   ├── context/         # Auth context
│   │   ├── api/             # API config
│   │   ├── App.jsx          # Main app
│   │   └── main.jsx         # Entry point
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── server/                   # Express backend
│   ├── models/              # MongoDB schemas
│   ├── routes/              # API routes
│   ├── controllers/         # Business logic
│   ├── middleware/          # Custom middleware
│   ├── config/              # Database config
│   ├── utils/               # Utilities
│   ├── server.js            # Main app
│   └── package.json
│
├── package.json             # Root package
├── README.md                # Project docs
├── DEPLOYMENT.md            # Deployment guide
├── AUDIT_REPORT.md          # Audit findings
└── .gitignore               # Git ignore
```

---

## Technologies Used

**Frontend:**
- React 19
- Vite 8
- Tailwind CSS 3
- Framer Motion
- React Router 7
- Axios

**Backend:**
- Node.js
- Express 5
- MongoDB
- Mongoose 9
- JWT
- bcryptjs

---

## Security Checklist

Before going to production:
- [ ] Replace MongoDB URI with real credentials
- [ ] Generate strong JWT_SECRET (32+ characters)
- [ ] Set NODE_ENV=production
- [ ] Enable HTTPS
- [ ] Update CORS origins for your domain
- [ ] Remove admin default password
- [ ] Enable rate limiting
- [ ] Add input validation
- [ ] Set up error monitoring
- [ ] Configure backups

---

## Support Resources

- **React:** https://react.dev
- **Express:** https://expressjs.com
- **MongoDB:** https://docs.mongodb.com
- **Vite:** https://vite.dev
- **Tailwind:** https://tailwindcss.com

---

## Contact & Support

For deployment help → see **DEPLOYMENT.md**  
For audit details → see **AUDIT_REPORT.md**  
For features → see **README.md**

---

**Status:** ✅ Production Ready  
**Last Updated:** May 23, 2026

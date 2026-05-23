# Aura Café - Production Deployment Guide

## Pre-Deployment Checklist

### Security
- [ ] JWT_SECRET is strong (32+ random characters)
- [ ] MONGO_URI is from MongoDB Atlas with credentials
- [ ] .env file is NOT committed to git
- [ ] .env.example file documents all required variables
- [ ] All secrets are in environment variables, not hardcoded
- [ ] NODE_ENV set to 'production'
- [ ] CORS origins configured for production domain

### Code Quality
- [ ] No console.log() statements in production code
- [ ] No commented-out code
- [ ] All dependencies are necessary (npm audit clean)
- [ ] Client builds successfully: `npm run build`
- [ ] No TypeScript errors
- [ ] ESLint passes: `npm run lint`

### Testing
- [ ] Homepage loads without errors
- [ ] Menu items fetch and display correctly
- [ ] Reservation form submits data to backend
- [ ] Admin login works
- [ ] Admin dashboard loads and displays reservations
- [ ] Menu CRUD operations work
- [ ] Responsive design tested on mobile
- [ ] API endpoints tested with Postman/Thunder Client

---

## Deployment Options

### Option 1: Vercel (Frontend) + Render (Backend)

#### Frontend: Vercel

1. **Push code to GitHub**
   ```bash
   git add .
   git commit -m "Production ready"
   git push origin main
   ```

2. **Deploy on Vercel**
   - Go to vercel.com
   - Click "New Project"
   - Import your GitHub repository
   - Select `client` folder as root
   - Add environment variable: `VITE_API_URL=https://your-backend-url/api`
   - Deploy

#### Backend: Render

1. **Push server code to GitHub** (if in separate repo)

2. **Deploy on Render**
   - Go to render.com
   - Create new Web Service
   - Connect your GitHub repo
   - Select `server` folder
   - Runtime: Node
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Add Environment Variables:
     - `MONGO_URI`: Your MongoDB Atlas URL
     - `JWT_SECRET`: Strong random secret
     - `NODE_ENV`: production
     - `FRONTEND_URL`: Your Vercel frontend URL
   - Deploy

3. **Update frontend API URL**
   - Update VITE_API_URL to your Render backend URL
   - Redeploy on Vercel

---

### Option 2: AWS (Frontend + Backend)

#### Using AWS Amplify (Frontend)

1. Deploy on AWS Amplify with GitHub integration
2. Configure build settings
3. Add environment variables

#### Using AWS EC2 + RDS (Backend)

1. Create EC2 instance (t2.micro for learning)
2. Install Node.js and npm
3. Clone repository
4. Install dependencies: `npm install`
5. Use PM2 for process management:
   ```bash
   npm install -g pm2
   pm2 start server.js --name "aura-cafe"
   pm2 startup
   pm2 save
   ```
6. Configure security groups for port 5000
7. Set environment variables in `/etc/environment` or `.env`

---

### Option 3: Heroku (Simple - Full Stack)

⚠️ Note: Heroku's free tier has been discontinued. Use Render or Railway instead.

---

### Option 4: Railway (Easiest Alternative)

1. Go to railway.app
2. Connect GitHub account
3. Select repository
4. Add MongoDB service
5. Add Node.js service
6. Connect services
7. Set environment variables in Railway dashboard
8. Deploy automatically on push

---

## Step-by-Step: Production Deployment (Vercel + Render)

### Step 1: Update Environment Variables

**server/.env**
```
PORT=5000
MONGO_URI=mongodb+srv://[username]:[password]@[cluster].mongodb.net/auracafe
JWT_SECRET=[generate 32+ char random string]
NODE_ENV=production
FRONTEND_URL=https://yourfrontend.vercel.app
```

**client/.env.production**
```
VITE_API_URL=https://yourbackend.onrender.com/api
```

### Step 2: Test Production Build Locally

```bash
# Test client build
cd client
npm run build
npm run preview  # Preview production build locally

# Test server in production mode
cd server
NODE_ENV=production npm start
```

### Step 3: Prepare Repository

```bash
# Add environment example files
git add server/.env.example client/.env.example

# Remove .env files from git (if not already ignored)
git rm --cached server/.env client/.env.local 2>/dev/null

# Commit
git commit -m "Add .env examples and prepare for production"
git push origin main
```

### Step 4: Deploy Backend (Render)

1. Create new Web Service on Render
2. Connect GitHub repo
3. Settings:
   - Root Directory: `server`
   - Build Command: `npm install`
   - Start Command: `npm start`
4. Add Environment Variables:
   ```
   PORT=5000
   MONGO_URI=[your MongoDB connection string]
   JWT_SECRET=[strong random secret]
   NODE_ENV=production
   FRONTEND_URL=https://[your-vercel-domain].vercel.app
   ```
5. Deploy and wait for success
6. Copy the deployed URL (e.g., https://aura-cafe-api.onrender.com)

### Step 5: Deploy Frontend (Vercel)

1. Create new project on Vercel
2. Import your GitHub repository
3. Settings:
   - Framework: React
   - Root Directory: `client`
4. Environment Variables:
   ```
   VITE_API_URL=[your render backend URL]/api
   ```
5. Deploy and wait for success
6. Your site will be live at provided URL

### Step 6: Verify Production Deployment

- [ ] Homepage loads at your Vercel URL
- [ ] API health check: `[backend-url]/api/health`
- [ ] Menu items display
- [ ] Admin login works
- [ ] Reservations submit successfully
- [ ] Mobile responsive ✅

---

## Database Setup: MongoDB Atlas

### Create Free Cluster

1. Go to cloud.mongodb.com
2. Sign up or log in
3. Create new project
4. Create cluster (choose M0 free tier)
5. Wait for cluster to be ready (5-10 mins)
6. Create database user:
   - Username: `cafe_user`
   - Password: [strong password]
7. Add your IP to whitelist (or allow all: 0.0.0.0/0)
8. Click "Connect" → "Connect your application"
9. Copy connection string
10. Replace `[password]` with your password
11. Use in MONGO_URI

---

## Post-Deployment Monitoring

### Set Up Error Tracking

1. **Sentry** (for frontend errors)
   - Sign up at sentry.io
   - Create React project
   - Add to client
   - Monitor errors in production

2. **Logging** (for backend)
   - Use Render/Railway logs
   - Monitor for errors

### Performance Monitoring

- Use Vercel Analytics for frontend
- Monitor MongoDB connection metrics
- Check API response times

### Backup Strategy

- MongoDB Atlas: Automatic backups included
- Export data regularly: Use MongoDB compass or atlas tools
- Test restore procedures monthly

---

## Scaling for Production

### Database
- Start with shared M0 cluster
- Scale to M2+ if hitting limits
- Enable automatic backups
- Configure read replicas for high traffic

### Backend
- Use PM2 cluster mode with multiple processes
- Add load balancer (Nginx)
- Cache frequently accessed data (Redis)
- Use CDN for static assets

### Frontend
- Already on Vercel CDN (global)
- Enable image optimization
- Code split large components

---

## Troubleshooting

### Frontend doesn't connect to backend

Check:
- VITE_API_URL is correct in production
- Backend is running and accessible
- CORS headers include frontend domain
- No firewall blocking requests

### Database connection fails

Check:
- MongoDB URI is correct
- Database exists
- User credentials are correct
- IP whitelist includes your server IP
- Connection string uses correct scheme (mongodb+srv://)

### Admin login fails

Check:
- Database is seeded: `npm run seed` on backend
- JWT_SECRET is same in env and code
- Email: `admin@auracafe.com`, Password: `admin123`
- Backend returning correct token

### Reservations not saving

Check:
- MongoDB connection working
- Reservation API returning 201 status
- No validation errors in response
- Database has write permissions

---

## Optimization Tips

### Frontend
- Enable Gzip compression
- Minimize CSS/JS
- Lazy load images
- Cache static assets

### Backend
- Enable request compression
- Add pagination to large queries
- Index database fields
- Use connection pooling

---

## Security Hardening

1. **Rate Limiting**
   ```javascript
   const rateLimit = require('express-rate-limit');
   const limiter = rateLimit({
     windowMs: 15 * 60 * 1000,
     max: 100
   });
   app.use('/api/', limiter);
   ```

2. **Input Validation**
   - Use express-validator on all endpoints
   - Sanitize user input
   - Validate email formats

3. **HTTPS Only**
   - Enable in production
   - Redirect HTTP to HTTPS
   - Use security headers

4. **Database Security**
   - Use strong passwords
   - Limit database user permissions
   - Enable encryption at rest

---

## Support & Resources

- Render Docs: https://render.com/docs
- Vercel Docs: https://vercel.com/docs
- MongoDB Docs: https://docs.mongodb.com
- Express Best Practices: https://expressjs.com/en/advanced/best-practice-security.html

---

**Last Updated:** May 2026  
**Status:** Production Ready ✅

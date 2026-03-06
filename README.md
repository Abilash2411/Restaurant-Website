# 🍽 Maison Élara — Full-Stack Restaurant Management System

A complete, production-ready restaurant website with customer-facing pages and a protected admin dashboard.

---

## ✨ Features

### Customer Side
- **Home Page** — Hero banner, featured dishes, about section, testimonials, CTA
- **Menu Page** — Category filters, search, responsive card grid
- **Reservation Page** — Full booking form with validation + success screen
- **About Page** — Restaurant story, team/chef profiles, values
- **Contact Page** — Contact form, info panel, embedded Google Maps

### Admin Dashboard
- **Login** — JWT authentication with bcrypt password hashing
- **Menu Management** — Add/edit/delete items, image upload, category & featured toggle
- **Reservation Management** — View, approve/reject/delete reservations, status filter
- **Messages** — View/read/delete contact form submissions, reply by email

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TailwindCSS, React Router v6 |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Image Upload | Multer |
| Notifications | react-hot-toast |
| Icons | react-icons |

---

## 📁 Folder Structure

```
restaurant-website/
├── client/                     # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/         # Navbar, Footer, LoadingSpinner
│   │   │   ├── customer/       # MenuCard
│   │   │   └── admin/          # AdminLayout
│   │   ├── context/
│   │   │   └── AuthContext.jsx # JWT auth state
│   │   ├── pages/
│   │   │   ├── customer/       # Home, Menu, Reservation, About, Contact
│   │   │   └── admin/          # Login, Dashboard, Menu, Reservations, Messages
│   │   ├── styles/
│   │   │   └── index.css       # Tailwind + custom styles
│   │   ├── utils/
│   │   │   └── api.js          # Axios instance with interceptors
│   │   ├── App.jsx
│   │   └── index.js
│   ├── package.json
│   └── tailwind.config.js
│
├── server/                     # Express backend
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── menuController.js
│   │   ├── reservationController.js
│   │   └── contactController.js
│   ├── middleware/
│   │   ├── auth.js             # JWT verification
│   │   └── upload.js           # Multer image upload
│   ├── models/
│   │   ├── User.js
│   │   ├── MenuItem.js
│   │   ├── Reservation.js
│   │   └── ContactMessage.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── menu.js
│   │   ├── reservations.js
│   │   └── contact.js
│   ├── uploads/                # Image storage (auto-created)
│   ├── index.js
│   └── package.json
│
├── package.json                # Root scripts for running both
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+ — [nodejs.org](https://nodejs.org)
- **MongoDB** — [mongodb.com](https://www.mongodb.com) or use [MongoDB Atlas](https://www.mongodb.com/atlas)
- **npm** v9+

### 1. Clone / Download the project

```bash
cd restaurant-website
```

### 2. Set up environment variables

**Server:**
```bash
cd server
cp .env.example .env
```

Edit `server/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/restaurant_db
JWT_SECRET=your_super_secret_key_minimum_32_chars
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

**Client:**
```bash
cd client
cp .env.example .env
```

Edit `client/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 3. Install dependencies

From the root directory:
```bash
npm install          # Installs concurrently
cd server && npm install
cd ../client && npm install
```

Or use the convenience script:
```bash
npm run install:all
```

### 4. Start MongoDB

**Local:**
```bash
mongod
```

**Or use MongoDB Atlas** — update `MONGODB_URI` in `.env` with your Atlas connection string.

### 5. Run the application

**Both server and client together (from root):**
```bash
npm run dev
```

**Or separately:**
```bash
# Terminal 1 — Backend
cd server && npm run dev

# Terminal 2 — Frontend
cd client && npm start
```

### 6. Access the app

| URL | Description |
|-----|-------------|
| http://localhost:3000 | Customer website |
| http://localhost:3000/admin/login | Admin portal |
| http://localhost:5000/api/health | API health check |

### 7. Default Admin Credentials

The server automatically creates an admin account on first run:

```
Email:    admin@restaurant.com
Password: admin123
```

> ⚠️ **Change these credentials** in production! Update via MongoDB shell or add a password change route.

---

## 🔌 API Reference

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Admin login → returns JWT |
| GET | `/api/auth/profile` | Get current admin (auth required) |

### Menu
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/menu` | Get all items (supports `?category=` & `?search=`) |
| GET | `/api/menu/featured` | Get featured items (for home page) |
| POST | `/api/menu` | Create item with image upload (auth required) |
| PUT | `/api/menu/:id` | Update item (auth required) |
| DELETE | `/api/menu/:id` | Delete item (auth required) |

### Reservations
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/reservations` | Submit a reservation (public) |
| GET | `/api/reservations` | Get all reservations (auth, supports `?status=`) |
| PUT | `/api/reservations/:id` | Update status (auth required) |
| DELETE | `/api/reservations/:id` | Delete reservation (auth required) |

### Contact
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/contact` | Submit contact message (public) |
| GET | `/api/contact` | Get all messages (auth required) |
| PUT | `/api/contact/:id/read` | Mark as read (auth required) |
| DELETE | `/api/contact/:id` | Delete message (auth required) |

---

## 🗄 Database Schema

### Users
```js
{ email, password (bcrypt), role: 'admin', createdAt, updatedAt }
```

### MenuItems
```js
{ name, description, price, category, image, featured, createdAt }
```

### Reservations
```js
{ name, email, phone, date, time, guests, specialRequest, status: 'pending|approved|rejected', createdAt }
```

### ContactMessages
```js
{ name, email, message, isRead, createdAt }
```

---

## 🌐 Deployment Guide

### Backend (e.g. Railway, Render, Heroku)

1. Set environment variables in your hosting platform:
   - `MONGODB_URI` (Atlas connection string)
   - `JWT_SECRET` (strong random string)
   - `CLIENT_URL` (your frontend domain)
   - `NODE_ENV=production`

2. Deploy the `server/` directory
3. Start command: `node index.js`

### Frontend (e.g. Vercel, Netlify)

1. Set environment variable:
   - `REACT_APP_API_URL=https://your-backend-domain.com/api`

2. Build command: `npm run build`
3. Publish directory: `build`
4. Deploy the `client/` directory

### File Uploads in Production

For production, replace Multer's disk storage with a cloud storage service:
- **AWS S3** with `multer-s3`
- **Cloudinary** with `multer-storage-cloudinary`
- **Google Cloud Storage**

---

## 🔒 Security Notes

- JWT tokens expire in 24 hours
- Passwords hashed with bcrypt (10 salt rounds)
- Admin routes protected by middleware
- File upload restricted to images only (5MB limit)
- CORS configured for specific origin
- Input validation on all form submissions

---

## 🎨 Customization

### Restaurant Name & Branding
- Update name "Maison Élara" in `Navbar.jsx`, `Footer.jsx`, `AdminLayout.jsx`, `public/index.html`
- Change `tailwind.config.js` colors to match your brand
- Replace hero/food images with your own (search Unsplash for `restaurant`, `food`)

### Adding More Categories
Edit the `CATEGORIES` array in:
- `server/models/MenuItem.js` (enum)
- `client/src/pages/customer/MenuPage.jsx`
- `client/src/pages/admin/AdminMenu.jsx`

---

## 🐛 Troubleshooting

**MongoDB connection refused**
→ Ensure MongoDB is running: `mongod` or check Atlas connection string

**Images not loading**
→ Ensure `server/uploads/` directory exists (auto-created on first run)
→ Check `REACT_APP_API_URL` is set correctly (without `/api` for image base URL)

**Admin login fails**
→ Check server console for "Default admin created" message
→ Verify MongoDB is connected and `JWT_SECRET` is set

**CORS errors**
→ Set `CLIENT_URL` in `server/.env` to match your frontend URL exactly

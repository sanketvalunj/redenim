# 🧵 ReDenim — Old Jeans. New Life.
Full-stack sustainable fashion platform built with React + Node.js + MongoDB.

## Tech Stack
| Layer     | Tech |
|-----------|------|
| Frontend  | React 18 + Vite + TailwindCSS + Framer Motion + Zustand |
| Backend   | Node.js + Express + MongoDB (Mongoose) |
| Auth      | JWT |
| Uploads   | Multer + Cloudinary |
| Email     | NodeMailer |
| Monorepo  | concurrently |

## Quick Start
```bash
git clone https://github.com/your-org/redenim.git && cd redenim
cp .env.example .env          # fill in values
npm run install:all           # install all dependencies
npm run dev                   # starts frontend :3000 + backend :5000
npm run seed --prefix backend # seed sample products
```

## API Endpoints
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login |
| GET  | /api/auth/me | Get current user |
| GET  | /api/products | All products (filter: ?category=) |
| GET  | /api/products/:id | Single product |
| POST | /api/donations | Submit donation (public) |
| POST | /api/orders | Place order (auth) |
| GET  | /api/orders/mine | My orders (auth) |
| POST | /api/contact | Send contact message |
| GET  | /api/memberships | Tier info |

## Stages
- [x] Stage 1 — Folder structure & boilerplate
- [ ] Stage 2 — Build React components (frontend UI)
- [ ] Stage 3 — Wire frontend to backend API
- [ ] Stage 4 — Auth flows (register/login)
- [ ] Stage 5 — Admin dashboard
- [ ] Stage 6 — Payment gateway integration
- [ ] Stage 7 — Deployment (Vercel + Railway)
# redenim

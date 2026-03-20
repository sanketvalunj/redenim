# ReDenim — Folder Structure

redenim/
├── .env.example              # env template
├── .gitignore
├── package.json              # root scripts (concurrently)
├── README.md
│
├── frontend/                 ← React + Vite
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── package.json
│   ├── public/
│   │   ├── images/           ← static images/OG
│   │   ├── icons/            ← favicon, PWA icons
│   │   └── fonts/            ← self-hosted fonts (optional)
│   └── src/
│       ├── main.jsx          ← React entry
│       ├── App.jsx           ← Routes + layout
│       ├── pages/            ← One file per route
│       │   ├── HomePage.jsx
│       │   ├── ProductsPage.jsx
│       │   ├── DonatePage.jsx
│       │   ├── MembershipPage.jsx
│       │   ├── AboutPage.jsx
│       │   └── ContactPage.jsx
│       ├── components/       ← Feature-grouped components
│       │   ├── navbar/
│       │   │   ├── Navbar.jsx
│       │   │   └── MobileMenu.jsx
│       │   ├── hero/
│       │   │   ├── Hero.jsx
│       │   │   ├── FloatingChip.jsx
│       │   │   ├── JeanGraphic.jsx
│       │   │   └── ImpactTicker.jsx
│       │   ├── products/
│       │   │   ├── ProductGrid.jsx
│       │   │   ├── ProductCard.jsx
│       │   │   └── FilterBar.jsx
│       │   ├── cart/
│       │   │   ├── CartDrawer.jsx
│       │   │   └── CartItem.jsx
│       │   ├── donate/
│       │   │   ├── DonateForm.jsx
│       │   │   └── PerksList.jsx
│       │   ├── membership/
│       │   │   ├── MembershipGrid.jsx
│       │   │   └── TierCard.jsx
│       │   ├── about/
│       │   │   ├── SpinningRing.jsx
│       │   │   └── ValuesSection.jsx
│       │   ├── contact/
│       │   │   ├── ContactForm.jsx
│       │   │   └── ContactInfo.jsx
│       │   └── footer/
│       │       └── Footer.jsx
│       ├── hooks/            ← Custom React hooks
│       │   ├── useCart.js        (Zustand store)
│       │   ├── useAuth.js        (Zustand store)
│       │   ├── useProducts.js    (fetch products from API)
│       │   └── useScrollReveal.js(IntersectionObserver)
│       ├── context/          ← React context (if needed)
│       ├── utils/
│       │   ├── api.js        (Axios instance + interceptor)
│       │   ├── formatPrice.js(Indian Rupee formatter)
│       │   └── constants.js  (categories, tier data)
│       └── styles/
│           ├── globals.css   (Tailwind base)
│           └── animations.css(float, stitch, reveal keyframes)
│
├── backend/                  ← Express + MongoDB
│   ├── package.json
│   ├── src/
│   │   ├── server.js         ← Express app entry
│   │   ├── config/
│   │   │   ├── db.js         (Mongoose connect)
│   │   │   └── seed.js       (sample data seeder)
│   │   ├── models/
│   │   │   ├── User.model.js
│   │   │   ├── Product.model.js
│   │   │   ├── Donation.model.js
│   │   │   └── Order.model.js
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   ├── product.controller.js
│   │   │   ├── donation.controller.js
│   │   │   ├── order.controller.js
│   │   │   └── contact.controller.js
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   ├── product.routes.js
│   │   │   ├── donation.routes.js
│   │   │   ├── order.routes.js
│   │   │   ├── membership.routes.js
│   │   │   └── contact.routes.js
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js  (protect, adminOnly)
│   │   │   └── upload.middleware.js(multer)
│   │   ├── services/         ← Business logic (email, cloudinary)
│   │   └── utils/            ← Helpers
│   └── uploads/
│       ├── products/         ← uploaded product images
│       ├── donations/        ← donation proof images
│       └── avatars/          ← user profile pics
│
├── shared/
│   └── types/
│       └── index.ts          ← shared TypeScript interfaces
│
├── docs/
│   └── STRUCTURE.md
│
└── .github/
    └── workflows/
        └── ci.yml            ← GitHub Actions CI

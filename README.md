# Fatima Clinic — Modern Dermatology, Laser & Skincare Website
**Tagline:** CONSULTATION | TREATMENT | CARE  
**Reference Website:** [Fatima's General Laser & Skin Care Clinic](https://fatimasgenerallaserskincareclinic.com/)

---

## 🏛️ Official Brand Guidelines & Design Tokens

| Token | Hex Value | Application |
| :--- | :--- | :--- |
| **Primary Navy Blue** | `#0B2D58` | Headings, primary brand identity, dark headers & footers |
| **Medical Teal** | `#0FA58C` | Primary CTA buttons, accents, icons, active tab highlights |
| **Soft Aqua** | `#A7E7DD` | Subtle border strokes, pill badges, ambient glows, accents |
| **Light Background** | `#F3FAFA` | Page body background, card alternate surfaces, inputs |
| **Text / Icon Gray** | `#667085` | Subtitles, body copy, timestamps, supporting meta text |

### Typography
- **Headings & Branding:** `Playfair Display` (Bold, 700)
- **Navigation, Body, UI & Buttons:** `Poppins` & `Montserrat`

---

## 🚀 Key Objectives & Implemented Features

1. **Professional Clinic Presentation:**
   - Hospital-grade clean healthcare aesthetic with spacious white & light-aqua surfaces.
   - Editorial split-layout hero with official tagline and verified clinical proof metrics.
2. **Comprehensive Treatment Catalogue:**
   - Dedicated treatments page and dynamic individual detail pages (`/treatments/:slug`).
   - Protocols for *Laser Hair Removal, Skin & Acne Treatments, Chemical Peels, PRP Treatments, Hair Fall Treatment, FUE Hair Transplant, and General Healthcare*.
3. **Doctor Profiles & Medical Integrity:**
   - Spotlight on **Dr. Fatima** (MBBS, MD Dermatology & Cosmetology, Fellowship in Laser Surgery) and **Dr. Adnan Khan** (Senior Hair Transplant Surgeon).
4. **Skincare Dispensary & Product Catalogue:**
   - Skincare product catalogue with category filtering, search, ingredient lists, and direct WhatsApp enquiry integration.
5. **Multi-Step Online Appointment Booking (`/book-appointment`):**
   - **Step 1:** Select Treatment & Specialist.
   - **Step 2:** Choose Appointment Date with real-time day availability check.
   - **Step 3:** Select Time Slot (Morning, Afternoon, Evening) with disabled booked slots.
   - **Step 4:** Patient contact details and optional clinical history with validation.
   - **Step 5:** Mandatory advance consultation fee payment (₹800) via **Razorpay Test Mode** to eliminate no-shows.
   - **Step 6:** Instant booking confirmation with reference ID (`FC-YYYYMM-XXXX`) and printable receipt.
6. **Protected Admin & Doctor Portal (`/admin`):**
   - JWT authentication (`admin@fatimaclinic.com` / `admin123`).
   - Real-time operational overview with KPI metrics (Total, Today's, Upcoming, Revenue).
   - Appointment search, filter, rescheduling, and status update management.
   - Availability & Schedule Manager (working days, opening/closing hours, breaks, blocked dates).
   - Treatments & Skincare product dispensary managers.

---

## 📁 Project Architecture

```
FatimaClinic/
├── frontend/
│   ├── public/
│   │   ├── logo.svg               # Official brand logo (Navy & Teal)
│   │   ├── logo-white.svg         # White logo for navy backgrounds
│   │   ├── robots.txt             # Search crawler directives
│   │   └── sitemap.xml            # SEO sitemap
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/            # Reusable UI (SEO, etc.)
│   │   │   ├── layout/            # Navbar, Footer
│   │   │   └── home/              # Hero, About, Treatments, WhyChooseUs, Doctor, Products, Testimonials, CTA
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── AboutUs.jsx
│   │   │   ├── TreatmentsPage.jsx
│   │   │   ├── TreatmentDetailPage.jsx
│   │   │   ├── ProductsPage.jsx
│   │   │   ├── ProductDetailPage.jsx
│   │   │   ├── BookAppointmentPage.jsx
│   │   │   ├── ContactPage.jsx
│   │   │   ├── AdminLogin.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── routes/                # React Router DOM configuration
│   │   ├── context/               # AuthContext (Admin authentication)
│   │   ├── services/              # API layer (Slots, Booking, Razorpay, Admin)
│   │   ├── utils/                 # Clinic verified data (treatments, products, doctors)
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css              # Tailwind CSS v4 design tokens
│   ├── package.json
│   ├── vite.config.js
│   └── postcss.config.js
├── backend/
│   ├── prisma/
│   │   └── schema.prisma          # PostgreSQL production database schema
│   ├── src/
│   │   ├── config/                # Environment variables & constants
│   │   ├── controllers/           # Auth, Appointments, Availability, Treatments, Products
│   │   ├── middleware/            # JWT authentication middleware
│   │   ├── routes/                # Express REST API routes
│   │   ├── services/              # RazorpayService & SlotService
│   │   ├── utils/                 # Persistent storage engine
│   │   ├── app.js
│   │   └── server.js
│   ├── data/
│   │   └── db.json                # Local persistent database
│   └── package.json
└── package.json                   # Root orchestrator scripts
```

---

## 🛠️ Development & Deployment Instructions

### 1. Running Frontend (React + Vite)
```powershell
cd frontend
npm run dev
```
Access at `http://localhost:5173`.

To build for production:
```powershell
cd frontend
npm run build
```
The optimized bundle is written to `frontend/dist/`.

### 2. Running Backend API (Express.js)
```powershell
cd backend
npm start
```
Runs at `http://localhost:5000`. Health check: `http://localhost:5000/api/health`.

### 3. Demo Admin Credentials
- **URL:** `http://localhost:5173/admin/login`
- **Email:** `admin@fatimaclinic.com`
- **Password:** `admin123`

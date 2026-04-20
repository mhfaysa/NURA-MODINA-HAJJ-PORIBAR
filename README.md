# 🕋 Nura Modina Hajj Poribar — Full Website + Admin Panel

A complete, professional React website for a Hajj & Umrah travel agency in Bangladesh.

---

## 🚀 Quick Start (VS Code)

### Prerequisites
- Node.js 18+ installed → https://nodejs.org
- VS Code installed

### Steps

```bash
# 1. Open the folder in VS Code
cd nura-modina

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

The website opens at **http://localhost:3000**
Admin panel is at **http://localhost:3000/admin**

---

## 🔐 Admin Panel Login

| URL          | http://localhost:3000/admin        |
|--------------|------------------------------------|
| Password     | `admin123`                         |
| Change it at | Admin → Settings → Change Password |

---

## 📁 Project Structure

```
nura-modina/
├── index.html              ← HTML entry + SEO meta tags
├── package.json            ← Dependencies
├── vite.config.js          ← Vite config (port 3000)
│
└── src/
    ├── main.jsx            ← React entry point
    ├── App.jsx             ← All routes defined here
    ├── index.css           ← Global styles + fonts
    │
    ├── data/
    │   └── store.js        ← All data (localStorage-backed)
    │                         Edit default packages/testimonials here
    │
    ├── components/
    │   ├── UI.jsx          ← Shared buttons, cards, components
    │   ├── Navbar.jsx      ← Top navigation
    │   ├── Footer.jsx      ← Site footer
    │   └── PublicLayout.jsx
    │
    ├── pages/              ← Public website pages
    │   ├── Home.jsx
    │   ├── About.jsx
    │   ├── Packages.jsx
    │   ├── Services.jsx
    │   ├── Gallery.jsx
    │   ├── Testimonials.jsx
    │   └── Contact.jsx
    │
    └── admin/              ← Admin panel (password protected)
        ├── AdminLogin.jsx
        ├── AdminLayout.jsx  ← Sidebar + topbar
        ├── ProtectedRoute.jsx
        ├── Dashboard.jsx    ← Overview + stats
        ├── ManageBookings.jsx
        ├── ManagePackages.jsx
        ├── ManageTestimonials.jsx
        ├── ManageGallery.jsx
        ├── ManageMessages.jsx
        └── AdminSettings.jsx
```

---

## 🌐 Pages

| Route           | Page              |
|-----------------|-------------------|
| `/`             | Home              |
| `/about`        | About Us          |
| `/packages`     | Hajj & Umrah Pkgs |
| `/services`     | Services          |
| `/gallery`      | Gallery           |
| `/testimonials` | Testimonials      |
| `/contact`      | Contact / Book    |

---

## 🛠️ Admin Panel Features

| Section       | What you can do                                      |
|---------------|------------------------------------------------------|
| Dashboard     | Stats overview, recent bookings, quick actions       |
| Bookings      | View/search inquiries, update status, call/WhatsApp  |
| Packages      | Add/edit/delete Hajj & Umrah packages + features     |
| Testimonials  | Approve/reject/edit customer reviews                 |
| Gallery       | Add/edit/delete photo items with emoji & category    |
| Messages      | Read inquiry messages, reply via phone/WhatsApp/email|
| Settings      | Agency info, contact details, stats, password        |

---

## ✏️ How to Customize

### Change Phone Numbers
Edit `src/admin/AdminSettings.jsx` or go to Admin → Settings

### Change Packages & Prices
Go to Admin → Packages → Edit any package

### Change Agency Name / Address
Go to Admin → Settings → Save

### Add Real Photos
Replace emoji in Gallery with `<img>` tags.
In `src/pages/Gallery.jsx`, edit the gallery item rendering.

### Connect WhatsApp
In Admin → Settings, enter your full WhatsApp number (with country code, no spaces):
Example: `8801712345678`

---

## 🏗️ Build for Production

```bash
npm run build
```
Output goes to `dist/` folder → upload to any web host (Netlify, Vercel, cPanel, etc.)

---

## 🌍 Deploy Free (Netlify)

1. `npm run build`
2. Go to https://netlify.com → "Add new site" → "Deploy manually"
3. Drag the `dist/` folder
4. Done! Free hosting with HTTPS.

---

## 🔧 Tech Stack

- **React 18** + **React Router v6**
- **Vite** (fast build tool)
- **localStorage** for data persistence (no backend needed)
- **Google Fonts** (Playfair Display, Noto Serif Bengali, Lato)

---

## 📱 SEO Meta Tags (per page — add to `index.html`)

### Homepage
```
Title: Nura Modina Hajj Poribar | নুরা মদিনা হজ পরিবার | Trusted Hajj & Umrah 2026
Desc:  Bangladesh's trusted Hajj & Umrah agency in Narayanganj. Economy, Premium & VIP packages from ৳80,000. 15+ years. Government registered.
Keywords: hajj package 2026, umrah package bangladesh, হজ প্যাকেজ ২০২৬, narayanganj hajj agency
```

### Packages Page
```
Title: Hajj & Umrah Packages 2026 | Nura Modina | ৳80,000 থেকে শুরু
Desc:  Best Hajj & Umrah packages from Bangladesh 2026. Economy ৳3,80,000 | Premium ৳5,50,000 | VIP ৳8,00,000. Book now!
```

### Contact Page
```
Title: Contact Nura Modina Hajj Poribar | Book Hajj Umrah 2026
Desc:  Contact us for Hajj & Umrah booking. Office: Narayanganj, Dhaka. Call/WhatsApp anytime.
```

---

## 🤝 Support

For customization help, WhatsApp us or raise a GitHub issue.

**Default Admin:** `admin123`
**Change it immediately in Settings!**

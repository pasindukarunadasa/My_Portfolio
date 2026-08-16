# ⚡ Pasindu Maduranga - Personal Portfolio Website

![Pasindu Maduranga Portfolio](public/photo.jpeg)

A modern, production-ready, client-side single-page Personal Portfolio Website for **Pasindu Maduranga** (Management & Information Technology Undergraduate at the University of Kelaniya). Built using **React**, **Vite**, **Tailwind CSS**, **Lucide Icons**, and **Framer Motion**.

---

## ✨ Features & Architecture

- 🎨 **High-Tech Aesthetic**: Deep Slate background (`#0B0F19`) default dark theme paired with Vibrant Cyan (`#06B6D4`) and Emerald (`#10B981`) accents.
- 🌓 **Seamless Light/Dark Mode**: Built-in theme switcher with instant Tailwind CSS class toggling.
- ⚡ **Single-Page Smooth Scrolling**: Responsive frosted-glass navbar (`backdrop-blur-md`) with smooth scroll navigation anchors.
- 👤 **Interactive Hero Section**: Animated avatar frame, typewriter role rotation effect, prominent CTAs, and large greeting badge.
- 📖 **About & Education Overview**: Highlights 2nd-year undergraduate standing at the University of Kelaniya (BSc. Hons MIT), academic references, community club involvement, and a vertical node education timeline.
- 💡 **Filterable Skills Matrix**: Categorized tabbed grid spanning *Programming & Tech*, *Management & Strategy*, *Tools & Platforms*, and *Soft Skills*.
- 🚀 **Interactive Projects Showcase**: Cards for software and systems projects (*Dasher Dapper C++ Game*, *E-Prescription System*, *Agile Task Workspace*, *Smart Inventory Model*) with modal detail views and GitHub links.
- 📜 **Verified Credentials**: Card showcase for Simplilearn and Alison certificates with code verification badges, view modal triggers, and direct PDF downloads.
- 📬 **Interactive Contact Section**: Contact cards (`mailto:`, `tel:`), real-time validated form, custom animated toast notification, and direct CV PDF download callout.
- 📄 **Direct Resume Download**: `Pasindu_Maduranga_CV.pdf` embedded directly for instant single-click downloads across the site.

---

## 🛠️ Technology Stack

| Category | Technology |
| :--- | :--- |
| **Framework** | [React 18](https://react.dev/) + [Vite](https://vitejs.dev/) |
| **Styling & Design** | [Tailwind CSS v3](https://tailwindcss.com/) + PostCSS + Autoprefixer |
| **Iconography** | [Lucide React](https://lucide.dev/) |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) + CSS Keyframes |
| **Fonts** | [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) |
| **Deployment & Build** | Static Client-Side App (Bundled via Vite) |

---

## 📁 Repository Structure

```
Portfolio/
├── public/
│   ├── certificates/
│   │   ├── business-analysis-basics.pdf
│   │   ├── foundation-of-project-management.pdf
│   │   └── trello-foundations.pdf
│   ├── Pasindu_Maduranga_CV.pdf
│   ├── photo.jpeg
│   └── profile-photo.png
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── CertificateModal.jsx
│   │   ├── Certificates.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectModal.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   └── Toast.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

## 🚀 Quick Start & Local Setup

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18 or higher) and `npm` installed.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/pasindukarunadasa/My_Portfolio.git
   cd My_Portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run local development server:**
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:3000`.

4. **Build for production:**
   ```bash
   npm run build
   ```
   The compiled production output will be generated inside the `dist/` directory.

---

## 👤 Personal Details & Contact

- **Name**: Pasindu Maduranga
- **Degree**: BSc (Hons) in Management and Information Technology (Reading, 2nd Year)
- **Institution**: Department of Industrial Management, Faculty of Science, University of Kelaniya
- **Location**: Samansirigama, Rathganga, Kudawa, Ratnapura, Sri Lanka
- **Email**: [pasindukarunadasa@gmail.com](mailto:pasindukarunadasa@gmail.com)
- **Phone**: [+94 76 600 3262](tel:0766003262)
- **GitHub**: [github.com/Pasindukarunadasa](https://github.com/Pasindukarunadasa)
- **LinkedIn**: [linkedin.com/in/pasindu-maduranga-b31634348](https://www.linkedin.com/in/pasindu-maduranga-b31634348)

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

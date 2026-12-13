# 🌿 Aurelia Care — Holistic Women’s Health & Skincare Platform

**Aurelia Care** is a modern, full-stack web application designed to bridge the gap between **internal women's health** (hormonal balance, menstrual cycle phases, gut health, and nutrition) and **external skincare** (hormonal acne, dryness, sensitivity, and pigmentation).

---

## ✨ Key Features

* **🧬 Interactive Skin & Cycle Assessment:** A multi-step onboarding quiz that analyzes menstrual cycle regularity, stress, gut health, and skin concerns to generate a tailored AM/PM skincare routine and internal wellness plan.
* **🌸 Cycle-Synced Wellness Dashboard:** Tracks the user's current cycle phase (*Menstrual, Follicular, Ovulatory, Luteal*) and dynamically adjusts daily skincare and lifestyle recommendations.
* **✅ Daily Routine & Habit Tracker:** Interactive checklists for morning/evening skincare steps, hydration, and holistic habits, paired with a daily symptom and breakout log.
* **📚 Educational Health Hub:** Curated, filterable guides exploring the gut-skin axis, PCOS management, and hormone-safe skincare ingredients.
* **🔒 Privacy-First Architecture:** Built with Supabase Row-Level Security (RLS) so personal health and cycle logs remain private to each user.

---

## 🛠️ Tech Stack

* **Frontend:** React (Vite), TypeScript, Tailwind CSS
* **Icons & UI Motion:** Lucide React, Framer Motion
* **Backend & Database:** Supabase (PostgreSQL & Authentication)
* **Deployment:** Vercel

---

## 🚀 Getting Started (Local Setup)

Follow these steps to run the project locally on your machine:

### 1. Clone the repository
```bash
git clone https://github.com
cd Aurelia-care/aurelia-care
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file inside the `aurelia-care` directory and add your Supabase credentials:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Start the development server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser to view the app.

---

## 📁 Project Structure

```text
Aurelia-care/
├── aurelia-care/           # Main React + Vite frontend application
│   ├── src/
│   │   ├── components/     # Reusable UI cards, navigation, disclaimers
│   │   ├── pages/          # Landing, Assessment Quiz, Dashboard, Learn
│   │   ├── lib/            # Supabase client & recommendation logic
│   │   └── App.tsx         # Main application routing
│   ├── package.json
│   └── tailwind.config.js
└── README.md               # Project documentation
```

---

## ⚠️ Medical Disclaimer

*The content, assessments, and skincare routines provided on Aurelia Care are for educational and informational purposes only and do not constitute professional medical advice, diagnosis, or treatment. Always consult a qualified dermatologist or healthcare provider regarding medical conditions.*

<div align="center">
  <img src="frontend/public/logo.png" alt="ClientFlow Logo" width="80" />
  <h1>ClientFlow</h1>
  <p>A full-stack MERN freelance client and project tracker built to manage leads, active projects, deadlines, and invoice payments in one clean dashboard.</p>
  <p>
    <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
    <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
    <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
    <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
    <img src="https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  </p>
</div>

---

## Project Description & Features

**ClientFlow** helps freelancers organize client engagements, track deliverables, and monitor cash flow from a single dashboard.

- **Full CRUD Management:** Create, view, edit, and delete client projects with real-time MongoDB persistence.
- **KPI Stats Dashboard:** Live calculation of Active Projects, Paid Revenue, Pending Revenue, and Overdue Invoices (formatted in INR).
- **Status Filtering & Search:** Filter projects by status (`All`, `Lead`, `In Progress`, `Review`, `Completed`) and search instantly by title, client name, or category.
- **Payment & Overdue Tracking:** One-click toggle between Paid and Unpaid, with automatic overdue detection based on deadline.
- **Responsive UI:** Clean layout styled with Tailwind CSS v4, Lucide icons, and custom branding.

---

## Technologies Used & Application Architecture

### Tech Stack

- **Frontend:** React, Vite, Tailwind CSS v4, Axios, Lucide React
- **Backend:** Node.js, Express.js
- **Database:** MongoDB & Mongoose

### Architecture Overview

ClientFlow follows a decoupled client-server architecture:

```text
React + Vite Frontend (localhost:5173)
        │
        │ Axios REST API requests (JSON)
        ▼
Express.js + Node.js Backend (localhost:5000)
        │
        │ Mongoose ODM
        ▼
MongoDB Atlas Database
```

### Project Structure

```text
clientflow-mern/
├── backend/          # Express server, routes, Mongoose models, and .env
├── frontend/         # React + Vite client, components, and public/logo.png
├── .gitignore        # Excludes node_modules, dist, and backend/.env
└── README.md
```

---

## Installation & Execution Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/VITTAL-E/Clientflow.git
cd Clientflow
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend/` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend server:

```bash
npm run dev
```

The API will run at `http://localhost:5000`.

### 3. Setup Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Screenshots & Demo

- **Demo Video**: [Watch ClientFlow Demo](demo/clientflow%20demo.mp4)


https://github.com/user-attachments/assets/cdb58b82-8df1-40ff-a0f6-5c295bfbe7c3


---

## Testing & Known Limitations

### Testing Performed

- **End-to-End CRUD Verification:** Created, edited, toggled payment status, and deleted projects in the UI, confirming changes persisted in MongoDB Atlas across page refreshes.
- **API & Database Connection Check:** Verified Express server startup (`localhost:5000`) and active MongoDB connection logs in the terminal.
- **UI & Build Checks:** Resolved Vite JSX transform errors in `Header.jsx` and verified responsive rendering across desktop and narrow viewports.
- **Security Hygiene:** Verified with `git status` before committing that `backend/.env` and `node_modules/` are excluded via root `.gitignore`.

### Known Limitations

- **No Authentication:** Built as a single-user freelance tracker; login/multi-user workspaces are not yet implemented.
- **Local Deployment Config:** Frontend currently targets `http://localhost:5000` for local development rather than a hosted production API URL.
- **Favicon Padding:** The browser tab icon uses `frontend/public/logo.png` directly; cropping excess padding from the PNG is recommended for sharper tab visibility on dark themes.
- **No Automated Test Suite:** Verification was performed manually rather than via unit/integration test runners (e.g., Jest or Cypress).

---

## Code0 Usage Experience

Code0 was used inside VS Code alongside manual development across four specific activities:

| #   | Development Activity                                                       | How Code0 Helped                                                                                                                          | What Was Independently Verified                                                                                                                                                            | Final Outcome                                                                                                   |
| --- | -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| 1   | **Header Branding & Custom Logo Integration (`Header.jsx`, `index.html`)** | Replaced the default `Layers` icon with `/logo.png`, removed unused `lucide-react` imports, and updated the favicon link in `index.html`. | Previewed the live app at `localhost:5173`, spotted that the logo rendered too small and that an extra closing `</div>` triggered a Vite OXC transform error, and fixed the JSX structure. | Clean, zoomed logo rendered in the header using `overflow-hidden` and CSS `scale-[1.8]` with zero build errors. |
| 2   | **UI Styling & Layout Refinement (Tailwind CSS v4)**                       | Assisted in structuring responsive Tailwind classes for the sticky header, KPI stat cards, filter controls, and action buttons.           | Checked visual alignment, spacing, and typography contrast on the running Vite dev server across both desktop and mobile widths.                                                           | Polished, consistent dashboard layout matching the freelance tracker workflow.                                  |
| 3   | **Environment & Repository Preparation (`.gitignore`, `README.md`)**       | Drafted documentation sections and suggested exclusions to keep `backend/.env` and `node_modules/` out of version control.                | Ran `git status` after `git add .` to confirm `backend/.env` was not staged, and resolved a GitHub 403 credential conflict via Windows Credential Manager to push under `VITTAL-E`.        | Public GitHub repository published cleanly with no leaked secrets and complete documentation.                   |
| 4   | **Backend & CRUD Flow Troubleshooting**                                    | Helped double-check Express endpoint integration and Axios request handling between `localhost:5173` and `localhost:5000`.                | Started both servers locally, monitored terminal logs for `MongoDB Connected`, and manually tested full CRUD cycles with browser reloads.                                                  | Fully functional CRUD application with real-time MongoDB persistence and accurate INR revenue stats.            |

---

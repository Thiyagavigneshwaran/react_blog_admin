# React Blog Admin (Tailwind)

This is a minimal React + Tailwind admin demo that satisfies the TASK:
- Static pages and navigation (Home, About Us, Programs, Curriculum, Media, Blog, Contact)
- Login page (username & password) — redirects to Dashboard on submit
- Dashboard with Add Blog form (Title, Image, Content)
- Blogs stored in `localStorage` and displayed on the main Blog page

How to run:
1. Install Node.js (v18+ recommended)
2. In project root:
   - `npm install`
   - `npm run dev`
3. Open the server URL shown by Vite (usually http://localhost:5173)

Notes:
- Authentication is mocked (sessionStorage). This is a static demo — no backend included.
- Image uploads are saved as base64 data URLs in localStorage (suitable for demo only).

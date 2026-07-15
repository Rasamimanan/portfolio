# 🧑‍💻 Portfolio Manokana — React (Vite) + Node.js/Express + Neon + Render

Portfolio manokana ho an'ny développeur informatique. Misy:
- Pejy publika (React + Vite) : About, Projets (sary/video demo), CV, Contact
- Backend API (Node.js/Express) mifandray amin'ny database **Neon (Postgres)**
- Pejy **admin** (`/admin`) hanovana ny profile, ny CV, ary ny projets, tsy ilàna kaody intsony

```
portfolio/
├── backend/     → API Express, mifandray amin'ny Neon
└── frontend/    → React + Vite (site publika + pejy admin)
```

---

## 1. Fanomanana ny database (Neon)

1. Mamorona kaonty ao amin'ny https://neon.tech (maimaimpoana)
2. Mamorona **Project** vaovao → mamorona database iray (ohatra: `portfolio`)
3. Ao amin'ny dashboard, alaino ny **Connection string** (pooled connection), toy izao:
   ```
   postgresql://user:password@ep-xxxx-pooler.region.aws.neon.tech/neondb?sslmode=require
   ```
4. Ao amin'ny Neon SQL editor, alefaso ny votoatin'ny `backend/db/schema.sql` (copy-paste ary "Run"). Io no mamorona ny tables (`profile`, `projects`, `messages`).

---

## 2. Fampandehanana ny backend eo an-toerana (lokaly)

```bash
cd backend
npm install
cp .env.example .env
```

Ovay ao amin'ny `.env`:
- `DATABASE_URL` → ilay connection string avy any Neon
- `ADMIN_PASSWORD` → mot de passe hidiranao ao amin'ny `/admin`
- `JWT_SECRET` → andian-tsoratra miafina lava (azo alaina ohatra amin'ny https://www.random.org/strings/)

```bash
npm run migrate   # mamorona ny tables ao amin'ny Neon (raha tsy mbola nataonao tamin'ny dingana 1.4)
npm run dev        # mandefa ny server amin'ny http://localhost:4000
```

Andramo: sokafy `http://localhost:4000/api/health` → tokony hiseho `{"status":"ok"}`.

---

## 3. Fampandehanana ny frontend eo an-toerana

```bash
cd frontend
npm install
cp .env.example .env
```

Ao amin'ny `.env` (`VITE_API_BASE_URL`) dia avelao ho `http://localhost:4000` raha mbola miasa lokaly.

```bash
npm run dev   # http://localhost:5173
```

- Pejy publika: `http://localhost:5173/`
- Pejy admin: `http://localhost:5173/admin` (ampiasao ny `ADMIN_PASSWORD` nataonao tao amin'ny `.env` an'ny backend)

---

## 4. Deploy ny backend any Render

1. Apetraho ao GitHub ny code rehetra (backend + frontend, folder tokana)
2. Ao amin'ny https://render.com → **New +** → **Web Service**
3. Ampidino ny repository GitHub-nao
4. Configuration:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Ao amin'ny **Environment Variables**, ampio:
   - `DATABASE_URL` = ilay connection string avy any Neon
   - `ADMIN_PASSWORD` = mot de passe admin
   - `JWT_SECRET` = clé miafina
6. "Create Web Service" → andraso ny deploy. Rehefa vita, mahazo adiresy toy izao ianao:
   ```
   https://portfolio-backend-xxxx.onrender.com
   ```

> ℹ️ Amin'ny plan maimaimpoana any Render, "mihavizana" ny serveur raha tsy misy mpitsidika aorian'ny fotoana kelikely, ka mety ho miadana kely ny valiny voalohany rehefa avy "mifoha" izy. Tsy hisy fiantraikany amin'ny database Neon izany satria tokana ihany ny hoentina mifandray amin'io.

---

## 5. Deploy ny frontend

Azo atao amin'ny Render (Static Site) na Netlify na Vercel. Ohatra amin'i **Render**:

1. **New +** → **Static Site**
2. Ampidino ilay repository GitHub ihany
3. Configuration:
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
4. Ao amin'ny **Environment Variables**:
   - `VITE_API_BASE_URL` = ilay adiresin'ny backend avy amin'ny dingana 4 (ohatra: `https://portfolio-backend-xxxx.onrender.com`)
5. "Create Static Site" → andraso ny deploy

Rehefa vita dia mahazo rohy toy izao ny site-nao:
```
https://portfolio-frontend-xxxx.onrender.com
```

Io no rohy hozarainao amin'ny mpampiasa asa/olona te-hijery ny portfolio-nao.

---

## 6. Ahoana ny fanovana ny votoatiny (CV, projets, mombamomba) rehefa efa online?

1. Mankanesa any amin'ny `https://<adiresin'ny frontend-nao>/admin`
2. Ampidiro ny `ADMIN_PASSWORD` nataonao
3. Ao amin'ny tab **profile.js** → ovay ny anarana, titre, bio, email, telefaona, ary indrindra:
   - `cv_url` → asio rohin'ny CV-nao (PDF). *(Torolalana: apetraho ao Google Drive na Dropbox ny CV, ataovy "Anyone with the link can view", ary alao ilay rohy)*
   - `photo_url`, `github_url`, `linkedin_url` → araka izay ilainao
4. Ao amin'ny tab **projects.js** → "+ Ampio projet vaovao" na "Ovay"/"Fafao" amin'ny projet efa misy:
   - `image_url` → rohin'ny sary demo (azo apetraka ao amin'ny [imgur.com](https://imgur.com) na Google Drive)
   - `video_url` → rohin'ny video demo (Youtube dia mety indrindra, na rohy mivantana amin'ny fichier .mp4)
   - `demo_url` → rohin'ny site/appli velona an'ilay projet
   - `github_url` → rohin'ny code source
5. Ao amin'ny tab **messages.js** → jereo ny hafatra rehetra nalefan'ny olona tao amin'ny formulaire contact

Tsy ilaina kaody na deploy vaovao amin'ireo fanovana ireo — mivantana daholo satria mivoaka amin'ny database Neon.

---

## 7. Fandrafetana ny fichier/folder

```
backend/
├── db/
│   ├── schema.sql       ← tables (profile, projects, messages)
│   ├── migrate.js        ← script fandefasana ny schema.sql
│   └── pool.js            ← fifandraisana amin'ny Neon
├── middleware/auth.js     ← fanamarinana token admin (JWT)
├── routes/
│   ├── auth.js            ← POST /api/auth/login
│   ├── profile.js         ← GET/PUT /api/profile
│   ├── projects.js        ← GET/POST/PUT/DELETE /api/projects
│   └── contact.js         ← POST/GET /api/contact
├── server.js
└── .env.example

frontend/
├── src/
│   ├── components/        ← Topbar, Hero, Projects, ProjectCard, DemoModal, CvSection, ContactSection, Footer
│   ├── pages/
│   │   ├── Portfolio.jsx  ← pejy publika
│   │   └── admin/          ← AdminLogin, AdminDashboard, ProfileForm, ProjectsManager, MessagesList
│   ├── lib/api.js          ← fetch helpers (public + admin)
│   ├── App.jsx              ← routes ("/" sy "/admin")
│   └── index.css            ← style tokana (theme "code editor")
└── .env.example
```

---

## 8. Fanontaniana matetika

**Azo ovaina ve ny endriky ny site (loko, tarehin-tsoratra)?**
Eny — ampiasaina **Tailwind CSS** ny site. Ny loko rehetra dia voafaritra ao amin'ny `frontend/tailwind.config.js` (`colors: { accent, "accent-2", surface, bg, sns }`), ary azo ovaina mivantana ao amin'ny className an'ny composants (`src/components/`, `src/pages/`) ihany koa raha misy fanovana kely tianao hatao.

**Manana domaine manokana ve aho?**
Azo ampiasaina amin'ny Render na Netlify ny domaine manokana (ohatra: `rasamimananafredddy.dev`), ao amin'ny paramaetatry ny "Custom Domain".

**Tsy mety ny fifandraisana amin'ny backend (CORS na 500 error)?**
Jereo raha marina ny `VITE_API_BASE_URL` (frontend) sy ny `DATABASE_URL` (backend). Azo jerena ny "Logs" ao amin'ny Render mba hahitana ny antony marina.

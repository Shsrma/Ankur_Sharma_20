# DEPLOYMENT GUIDE: Ankur Sharma — Smart Professional Portfolio 2.0

## 1. Frontend Deployment (Netlify)

The frontend is fully configured for automated continuous deployment on Netlify.

### Build Settings
- **Build Command:** `npm run build`
- **Publish Directory:** `dist`
- **Node.js Version:** `20` (specified in `netlify.toml`)

### `netlify.toml` Architecture
```toml
[build]
  publish = "dist"
  command = "npm run build"

[build.environment]
  NODE_VERSION = "20"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

### Deployment Steps on Netlify
1. Connect repository `https://github.com/Shsrma/ankur-s-cyber-canvas` to Netlify.
2. Under **Site Configuration > Build & deploy**, ensure the build command is `npm run build` and the publish directory is `dist`.
3. Add any production environment variables under **Environment variables**:
   - `VITE_API_URL` (URL of your deployed backend service or Netlify functions).
4. Trigger deploy. Netlify will build and deploy Portfolio 2.0 to your production URL [ankursharma-20.netlify.app](https://ankursharma-20.netlify.app/).

---

## 2. Backend Deployment (Render / Railway / Container Service)

The backend is located in the `backend/` directory.

### Environment Variables
Configure the following in your backend hosting environment:
```env
PORT=5000
NODE_ENV=production
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/cyber_canvas?retryWrites=true&w=majority
FRONTEND_URL=https://ankursharma-20.netlify.app
ADMIN_SECRET_KEY=<generate_a_secure_random_hex_key>
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=10

# Optional SMTP for Contact Form relay
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=ankurbpradhan@gmail.com
SMTP_PASS=<app-specific-password>
```

### Start Command
```bash
cd backend && npm start
```

---

## 3. Post-Deployment Verification Checklist
- [ ] Visit homepage `https://ankursharma-20.netlify.app/`
- [ ] Verify that Dark Mode is the default theme, and toggling to Light Mode persists across refreshes.
- [ ] Verify that clicking "Download Resume" in the Hero and Navbar immediately downloads `Ankur_Sharma_Resume.pdf` (source: `Ankur_Sharma_FlowCV_Resume_2026-05-09.pdf`).
- [ ] Test navigation routes: `/about`, `/experience`, `/skills`, `/projects`, `/certifications`, `/education`, `/achievements`, `/activity`, `/contact`, `/privacy`.
- [ ] Verify that the WhatsApp button opens `https://wa.me/919414407192?text=...` without exposing the phone number as plain text on the page.
- [ ] Verify that the IBM Cyber Security certificate PDF opens and displays properly.
- [ ] Access `/admin` and verify that the passcode gate protects the management portal.

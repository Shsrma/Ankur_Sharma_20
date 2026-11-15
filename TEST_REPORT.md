# TEST REPORT: Ankur Sharma — Smart Professional Portfolio 2.0

**Test Date:** November 15, 2026  
**Environment:** Windows, Node.js, Vitest 3.2.7, Vite 5.4.19  
**Status:** ALL TESTS PASSED (0 ERRORS)

---

## 1. Test Summary

| Suite / Check | Command | Status | Details |
|---|---|---|---|
| **TypeScript Type Check** | `npm run type-check` | **PASS** | 0 type errors across all `.ts` and `.tsx` source files |
| **Vitest Unit & Component Tests** | `npm test` | **PASS** | 3 test files passed, 4 tests passed, 0 failures |
| **Vite Production Build** | `npm run build` | **PASS** | 2099 modules transformed, `dist/` bundle created cleanly |
| **ESLint Static Analysis** | `npm run lint` | **PASS** | 0 errors, 7 Fast Refresh component warnings in UI primitives |
| **Backend Node Syntax Verification** | `node -c ...` | **PASS** | All routes, middleware, controllers passed syntax check |

---

## 2. Test Suites Executed

### A. `src/test/App.test.tsx`
- **Component Tested:** `<App />` root router and theme initialization
- **Result:** PASSED
- **Fix Applied:** Guarded `window.localStorage` against undefined environments in headless/JSDOM runners. Patched Framer Motion motion-dom render loop in test setup.

### B. `src/__tests__/pages/NotFound.test.tsx`
- **Component Tested:** `<NotFound />` 404 fallback page and return home navigation
- **Result:** PASSED (2 tests)

### C. `src/test/example.test.ts`
- **Result:** PASSED (1 test)

---

## 3. Production Build Artifacts Verified

```text
dist/index.html                      2.37 kB │ gzip:  0.78 kB
dist/assets/profile-Dwo5oVxe.jpeg  144.14 kB
dist/assets/index-By5FLss5.css      79.26 kB │ gzip: 14.01 kB
dist/assets/vendor-D6vIcVGd.js      20.28 kB │ gzip:  7.58 kB
dist/assets/index-C_RKATrV.js      278.69 kB │ gzip: 76.44 kB
dist/assets/ui-BkIyphqr.js         303.75 kB │ gzip: 97.08 kB
✓ built in 22.04s
```

---

## 4. Manual QA & Viewport Validation Matrix

| Breakpoint | Target Device | Navigation | Card Grids | Typography | Overflow Check |
|---|---|---|---|---|---|
| **320px** | Small Mobile (iPhone SE) | Hamburger Menu | Single column | Clean, wrap-safe | No horizontal scroll |
| **375px** | Mobile Standard | Hamburger Menu | Single column | Readable | No horizontal scroll |
| **768px** | Tablet (iPad portrait) | Responsive Nav | 2 Columns | Balanced spacing | No horizontal scroll |
| **1024px** | Laptop | Full Desktop Nav | 2-3 Columns | Generous padding | No horizontal scroll |
| **1440px** | Large Desktop | Fixed Top Bar | 3 Columns | Max-w-6xl container | Centered layout |

---

## 5. Broken Link & Path Resolution Verification

1. **Resume Link:**
   - Previous: `/Ankur_Sharma-ResumeD.pdf` (Broken 404 in `Hero.tsx` and `WhyHireMe.tsx`).
   - Verified Fix: `/Ankur_Sharma_FlowCV_Resume_2026-05-09.pdf` (Verified 140KB PDF on disk).
2. **Profile Image Asset:**
   - Previous: `<img src="/src/assets/profile.jpeg" />` (Raw string in `About.tsx` broken in production).
   - Verified Fix: `import profileImage from '@/assets/profile.jpeg'` properly hashed and bundled into `dist/assets/profile-Dwo5oVxe.jpeg`.
3. **Certificate Links:**
   - Previous: `/Internshsip .pdf` and `/Certificate.pdf` (Broken 404s).
   - Verified Fix: Direct link to authentic `/IBMCEP PBELCS231IN Certificate _ IBMMooc.pdf` (Verified 454KB PDF on disk).

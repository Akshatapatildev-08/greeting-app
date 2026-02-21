# Greeting App

A modern, centered greeting web application with animated celebrations.

> 📖 **Quick Start Guide**: See [RUN.md](RUN.md) for detailed instructions on running and testing the app.

## Features

- **Enter Your Name** label and text input
- Placeholder: "Type your name here"
- **Greet** button
- Displays "Hello [name]" below the button when clicked
- 3 random background animations: Confetti, Party Popper, Glowing Burst
- One animation per click; no overlap
- Centered, attractive UI

## Quick Start (No npm/Node.js Required)

Open `index.html` directly in your browser:

```text
Double-click index.html
or
Right-click → Open with → Your browser
```

The app works fully without npm or Node.js.

---

## Troubleshooting: "npm is not recognized"

This means **Node.js is not installed** or not in your PATH. Fix it:

### Option A: Install Node.js (recommended)

1. Go to **https://nodejs.org**
2. Download the **LTS** version (green button)
3. Run the installer
4. Check **"Add to PATH"** during setup
5. **Restart your terminal** (or Cursor) after install
6. Run:
   ```powershell
   cd "c:\Users\Akshata\greeting app"
   npm install
   ```

### Option B: Add Node.js to PATH (if already installed)

If Node.js is installed (e.g. in `C:\Program Files\nodejs\`):

1. Press **Win + S**, type **Environment Variables**
2. Open **Edit the system environment variables**
3. Click **Environment Variables**
4. Under **User variables**, select **Path** → **Edit** → **New**
5. Add the Node.js folder, e.g. `C:\Program Files\nodejs`
6. Click **OK**, then **restart your terminal**

### Option C: Skip npm entirely

Use the app without tests:

- Double-click `index.html` to open in your browser

---

## Full Setup (With Tests)

### Prerequisites

- [Node.js](https://nodejs.org/) (v16+)

### 1. Install Dependencies

```powershell
cd "c:\Users\Akshata\greeting app"
npm install
```

### 2. Install Playwright Browsers (for tests)

```powershell
npx playwright install
```

### 3. Run the App

**Option A – Using serve (recommended):**

```powershell
npm run serve
# or
npx serve . -l 3000
```

Then open: **http://localhost:3000**

**Option B – Using Python (if installed):**

```powershell
python -m http.server 3000
```

Then open: **http://localhost:3000**

### 4. Run Tests

Start the app first (in a separate terminal), then:

```powershell
npm test
# or
npx playwright test
```

Run tests in headed mode (see browser):

```powershell
npm run test:headed
```

## Project Structure

```text
greeting app/
├── index.html          # Main HTML
├── css/
│   └── styles.css      # Styles
├── js/
│   └── app.js          # Logic & animations
├── tests/
│   └── e2e.spec.js     # Playwright E2E tests
├── package.json
├── playwright.config.js
└── README.md
```

## Commands Summary

| Action | Command |
|--------|---------|
| Install deps | `npm install` |
| Run app | `npm run serve` or `npx serve . -l 3000` |
| Run tests | `npm test` |
| Open app | http://localhost:3000 |

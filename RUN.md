# How to Run and Test the Greeting App

## Quick Start (No Installation Required)

The app works directly in your browser without any installation!

### Option 1: Double-click Method
1. Navigate to the project folder: `c:\Users\Akshata\greeting app`
2. Double-click `index.html`
3. The app will open in your default browser

### Option 2: Right-click Method
1. Right-click on `index.html`
2. Select "Open with" → Choose your browser (Chrome, Firefox, Edge, etc.)

---

## Full Testing Setup (With Automated Tests)

### Prerequisites
- **Node.js** (v16 or higher) - Download from https://nodejs.org
- After installing Node.js, restart your terminal/command prompt

### Step 1: Install Dependencies

Open PowerShell or Command Prompt in the project folder:

```powershell
cd "c:\Users\Akshata\greeting app"
npm install
```

### Step 2: Install Playwright Browsers (for automated tests)

```powershell
npx playwright install
```

### Step 3: Run the App

**Option A - Using npm serve (Recommended):**
```powershell
npm run serve
```
Then open: **http://localhost:3000**

**Option B - Using Python (if Python is installed):**
```powershell
python -m http.server 3000
```
Then open: **http://localhost:3000**

**Option C - Using Node.js http-server:**
```powershell
npx http-server -p 3000
```
Then open: **http://localhost:3000**

### Step 4: Run Automated Tests

**In a NEW terminal window** (keep the server running in the first terminal):

```powershell
cd "c:\Users\Akshata\greeting app"
npm test
```

**To see tests run in browser (headed mode):**
```powershell
npm run test:headed
```

---

## Manual Testing Checklist

Open `test-manual.html` in your browser for an interactive checklist, or verify manually:

### ✅ UI Elements
- [ ] Label "Enter Your Name" is visible
- [ ] Text input with placeholder "Type your name here" is visible
- [ ] Button labeled "Greet" is visible
- [ ] UI is centered on the page
- [ ] UI looks visually attractive

### ✅ Greeting Functionality
- [ ] Enter a name → Click "Greet" → Displays "Hello [name]"
- [ ] Click "Greet" with empty input → Displays "Hello"
- [ ] Greeting appears below the button
- [ ] Pressing Enter in input field triggers greeting

### ✅ Animations
- [ ] Click "Greet" → An animation appears (confetti, party popper, or glowing burst)
- [ ] Click multiple times → Different animations appear randomly
- [ ] Animations clear properly before the next one starts (no overlap)
- [ ] All 3 animation types are visible (test multiple clicks)

---

## Verification Script

If Node.js is installed, you can run the verification script:

```powershell
node verify.js
```

This checks:
- All required files exist
- HTML structure is correct
- JavaScript functionality is implemented
- CSS styles are present

---

## Troubleshooting

### "npm is not recognized"
- **Solution**: Install Node.js from https://nodejs.org
- Make sure to check "Add to PATH" during installation
- Restart your terminal after installation

### "Port 3000 already in use"
- **Solution**: Stop the other process using port 3000, or use a different port:
  ```powershell
  npx serve . -l 3001
  ```
  Then open: http://localhost:3001

### Tests fail to connect
- **Solution**: Make sure the app server is running before running tests
- The server should be running on http://localhost:3000

### Animations not working
- **Solution**: Make sure JavaScript is enabled in your browser
- Check browser console (F12) for any errors

---

## Expected Test Results

When running `npm test`, you should see:

```
Running 11 tests using 1 worker

  ✓ shows label "Enter Your Name"
  ✓ shows input with placeholder "Type your name here"
  ✓ shows Greet button
  ✓ displays Hello + name when button clicked
  ✓ displays "Hello" when name is empty
  ✓ displays greeting below the button
  ✓ triggers animation on click
  ✓ animations do not overlap - clears before next animation
  ✓ randomly selects different animations
  ✓ UI elements are centered
  ✓ input accepts Enter key to trigger greeting
  ✓ greeting updates when name changes

  12 passed
```

---

## Project Structure

```
greeting app/
├── index.html              # Main HTML file
├── css/
│   └── styles.css          # All styling
├── js/
│   └── app.js              # App logic & animations
├── tests/
│   └── e2e.spec.js         # Playwright E2E tests
├── test-manual.html        # Manual testing checklist
├── verify.js               # Verification script
├── package.json            # Dependencies
├── playwright.config.js    # Test configuration
├── README.md               # Project documentation
└── RUN.md                  # This file
```

---

## Commands Summary

| Action | Command |
|--------|---------|
| **Run app (simple)** | Double-click `index.html` |
| **Run app (server)** | `npm run serve` |
| **Run tests** | `npm test` |
| **Run tests (visible)** | `npm run test:headed` |
| **Verify structure** | `node verify.js` |
| **Install deps** | `npm install` |

---

## Features Verified ✅

- ✅ Label "Enter Your Name" displayed
- ✅ Text input with placeholder "Type your name here"
- ✅ Button labeled "Greet"
- ✅ Displays "Hello [name]" when clicked
- ✅ 3 different animations (confetti, party popper, glowing burst)
- ✅ Random animation selection per click
- ✅ Animations don't overlap (proper clearing)
- ✅ UI centered and visually attractive
- ✅ Enter key support
- ✅ Comprehensive test coverage

**The app is ready to use!** 🎉

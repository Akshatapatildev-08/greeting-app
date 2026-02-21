// Simple verification script to check project structure
const fs = require('fs');
const path = require('path');

console.log('🔍 Verifying Greeting App Structure...\n');

const requiredFiles = [
  'index.html',
  'css/styles.css',
  'js/app.js',
  'tests/e2e.spec.js',
  'package.json',
  'playwright.config.js'
];

let allFilesExist = true;

requiredFiles.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - MISSING`);
    allFilesExist = false;
  }
});

console.log('\n📋 Checking HTML structure...');
try {
  const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
  const checks = {
    'Label "Enter Your Name"': html.includes('Enter Your Name'),
    'Input placeholder': html.includes('Type your name here'),
    'Greet button': html.includes('Greet') && html.includes('greet-btn'),
    'CSS link': html.includes('css/styles.css'),
    'JS script': html.includes('js/app.js'),
    'Animation container': html.includes('animation-container')
  };
  
  Object.entries(checks).forEach(([check, passed]) => {
    console.log(passed ? `✅ ${check}` : `❌ ${check}`);
    if (!passed) allFilesExist = false;
  });
} catch (err) {
  console.log('❌ Error reading index.html');
  allFilesExist = false;
}

console.log('\n📋 Checking JavaScript functionality...');
try {
  const js = fs.readFileSync(path.join(__dirname, 'js/app.js'), 'utf8');
  const jsChecks = {
    'Animation types defined': js.includes('confetti') && js.includes('partyPopper') && js.includes('glowingBurst'),
    'Clear animation function': js.includes('clearAnimation'),
    'Random animation selection': js.includes('getRandomAnimation'),
    'Greeting display logic': js.includes('Hello'),
    'Event listeners': js.includes('addEventListener')
  };
  
  Object.entries(jsChecks).forEach(([check, passed]) => {
    console.log(passed ? `✅ ${check}` : `❌ ${check}`);
    if (!passed) allFilesExist = false;
  });
} catch (err) {
  console.log('❌ Error reading js/app.js');
  allFilesExist = false;
}

console.log('\n📋 Checking CSS styles...');
try {
  const css = fs.readFileSync(path.join(__dirname, 'css/styles.css'), 'utf8');
  const cssChecks = {
    'Centered layout': css.includes('center') || css.includes('flex'),
    'Animation styles': css.includes('@keyframes') || css.includes('animation'),
    'Confetti styles': css.includes('.confetti'),
    'Glow burst styles': css.includes('.glow-burst')
  };
  
  Object.entries(cssChecks).forEach(([check, passed]) => {
    console.log(passed ? `✅ ${check}` : `❌ ${check}`);
    if (!passed) allFilesExist = false;
  });
} catch (err) {
  console.log('❌ Error reading css/styles.css');
  allFilesExist = false;
}

console.log('\n' + '='.repeat(50));
if (allFilesExist) {
  console.log('✅ All structural checks passed!');
  console.log('\n📝 Next steps:');
  console.log('   1. Open index.html in your browser to test manually');
  console.log('   2. Or run: npm install && npm test (if Node.js is installed)');
} else {
  console.log('❌ Some checks failed. Please review the errors above.');
}
console.log('='.repeat(50));

const { execSync } = require('child_process');
const fs = require('fs');

console.log('🚀 Setting up Firebase for Scope App Media...\n');

// Check if .firebaserc exists
if (!fs.existsSync('.firebaserc')) {
  console.log('📝 Creating .firebaserc file...');
  const firebaserc = {
    "projects": {
      "default": "scope-media"
    }
  };
  fs.writeFileSync('.firebaserc', JSON.stringify(firebaserc, null, 2));
  console.log('✅ .firebaserc created');
}

// Check if firebase.json exists
if (!fs.existsSync('firebase.json')) {
  console.log('📝 Creating firebase.json file...');
  const firebaseConfig = {
    "hosting": {
      "public": "out",
      "ignore": [
        "firebase.json",
        "**/.*",
        "**/node_modules/**"
      ],
      "rewrites": [
        {
          "source": "**",
          "destination": "/index.html"
        }
      ]
    },
    "firestore": {
      "rules": "firestore.rules",
      "indexes": "firestore.indexes.json"
    }
  };
  fs.writeFileSync('firebase.json', JSON.stringify(firebaseConfig, null, 2));
  console.log('✅ firebase.json created');
}

console.log('\n🎯 Firebase configuration complete!');
console.log('\n📋 Next steps:');
console.log('1. Run: npm run build');
console.log('2. Run: npx firebase deploy');
console.log('\n🌐 Your app will be available at: https://scope-media.web.app');


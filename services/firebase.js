// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyCL7h7UtYg3zA8e1DeN_pUvGLjMK1Br1KQ",
    authDomain: "khala-awards-2026.firebaseapp.com",
    projectId: "khala-awards-2026",
    storageBucket: "khala-awards-2026.firebasestorage.app",
    messagingSenderId: "243274945411",
    appId: "1:243274945411:web:3427473cecd205fbfedcb6"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Firestore Database
const db = firebase.firestore();
console.log("✅ Firebase Connected");
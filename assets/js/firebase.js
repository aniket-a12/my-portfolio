 import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";

import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

const firebaseConfig = {

    apiKey: "AIzaSyDDMn_MtOAADYnDEcO8kSUOy-Dc9H-77m8",

    authDomain: "aniket-portfolio-01.firebaseapp.com",

    projectId: "aniket-portfolio-01",

    storageBucket: "aniket-portfolio-01.firebasestorage.app",

    messagingSenderId: "655904851744",

    appId: "1:655904851744:web:f25586478b894f80e13945"

};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { db };
// STEP 3: paste YOUR Firebase config below (Firebase Console > Project settings > Your apps > Web app)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBwjj1ZQuj5J3JEsF4sSIHBV-0lgm7Ycw4",
  authDomain: "mlrlandbroker-c91e4.firebaseapp.com",
  projectId: "mlrlandbroker-c91e4",
  appId: "1:1043570277069:web:9b708c861be46f4ed4c784"
};

export const BROKER = { name: "Nancy", phone: "+91 9945845542", whatsapp: "919945845542", email: "mlr.landbroker@gmail.com" };
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

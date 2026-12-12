import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import { getFirestore, doc } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
export const app = initializeApp({apiKey:'AIzaSyBpxQ-WgdQ-ZYbn-eLV0gAFqcZ34lZ5NzY',authDomain:'student-residences-budapest2.firebaseapp.com',projectId:'student-residences-budapest2',appId:'1:911450668769:web:75d85d0e32d78e8a7c81a0'});
export const roomDoc = doc(getFirestore(app),'apartments','nepszinhaz');

export const jozsefDoc = doc(getFirestore(app),'apartments','jozsef37');

export const corvinDoc = doc(getFirestore(app),'apartments','corvin4');

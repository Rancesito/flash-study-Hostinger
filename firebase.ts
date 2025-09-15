// FIX: Changed imports to use the Firebase v9 compatibility layer, which provides the v8 namespaced API and resolves all errors in this file.
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyBn7SMeo7rXc8Lgqz82ZAx5pdVejNJLxqg",
    authDomain: "flash-study-70a75.firebaseapp.com",
    projectId: "flash-study-70a75",
    storageBucket: "flash-study-70a75.firebasestorage.app",
    messagingSenderId: "547422361954",
    appId: "1:547422361954:web:b78980c6c3d5b91261b43b"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
// FIX: Switched to v8 API style for getting auth and firestore instances.
const auth = firebase.auth();
const db = firebase.firestore();
const googleProvider = new firebase.auth.GoogleAuthProvider();
// FIX: Export firestore namespace to access FieldValue.
const firestore = firebase.firestore;

export type User = firebase.User;

export { app, auth, db, googleProvider, firestore };
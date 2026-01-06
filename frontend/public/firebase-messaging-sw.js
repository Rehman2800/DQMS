// public/firebase-messaging-sw.js

// Give the service worker access to Firebase Messaging.
importScripts('https://www.gstatic.com/firebasejs/9.15.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.15.0/firebase-messaging-compat.js');

// Initialize the Firebase app in the service worker by passing in your config
// (Use the same config values from your lib/firebase.js)
firebase.initializeApp({
  apiKey: "AIzaSyAfUY2FlTiXnMhLvkOyTZle8-WyBvWwUrc", //Use apikey directly because it cannot link with .env file
  authDomain: "ezq1-77088.firebaseapp.com",
  projectId: "ezq1-77088",
  storageBucket: "ezq1-77088.firebasestorage.app",
  messagingSenderId: "531926540462",
  appId: "1:531926540462:web:01f5394e5a1e6037a28d3f"
});

const messaging = firebase.messaging();

// This handles messages received while the app is in the background
messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);

});

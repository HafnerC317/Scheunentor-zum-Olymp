// Firebase Cloud Messaging Service Worker

importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging-compat.js');

// Firebase-Konfiguration
firebase.initializeApp({
    apiKey: "AIzaSyB10Cg21fLzUlaKkNWsJlhln3RNcSRY2yc",
    authDomain: "scheunentor-zum-olymp.firebaseapp.com",
    projectId: "scheunentor-zum-olymp",
    storageBucket: "scheunentor-zum-olymp.firebasestorage.app",
    messagingSenderId: "422113784319",
    appId: "1:422113784319:web:53fb85cf10490a40d4f7ca",
    measurementId: "G-BN52W45DP8"
});

const messaging = firebase.messaging();

// Hintergrund-Benachrichtigungen (wenn App geschlossen ist)
messaging.onBackgroundMessage((payload) => {
    console.log('[SW] Hintergrund-Benachrichtigung empfangen:', payload);
    
    const notificationTitle = payload.notification.title || 'Neuer Spieler geteilt';
    const notificationOptions = {
        body: payload.notification.body || 'Jemand hat einen Spieler mit dir geteilt!',
        icon: payload.notification.icon || 'https://via.placeholder.com/128?text=SZO',
        badge: 'https://via.placeholder.com/96?text=SZO',
        tag: 'shared-player',
        requireInteraction: true
    };
    
    return self.registration.showNotification(notificationTitle, notificationOptions);
});

// Benachrichtigung angeklickt
self.addEventListener('notificationclick', (event) => {
    console.log('[SW] Benachrichtigung angeklickt');
    event.notification.close();
    
    event.waitUntil(
        clients.openWindow('/')
    );
});

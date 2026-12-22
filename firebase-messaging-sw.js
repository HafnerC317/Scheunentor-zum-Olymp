// firebase-messaging-sw.js
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging-compat.js');

// Firebase Config (GLEICHE WIE IN index.html!)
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

// Benachrichtigungen im Hintergrund empfangen
messaging.onBackgroundMessage((payload) => {
    console.log('📬 Hintergrund-Benachrichtigung:', payload);
    
    const notificationTitle = payload.notification.title;
    const notificationOptions = {
        body: payload.notification.body,
        icon: payload.notification.icon || 'https://via.placeholder.com/128?text=⚽',
        badge: 'https://via.placeholder.com/96?text=⚽',
        data: payload.data
    };
    
    self.registration.showNotification(notificationTitle, notificationOptions);
});

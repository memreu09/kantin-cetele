// =========================================================================
// FIREBASE AYARLARI — Sadece aşağıdaki tırnak içindeki alanları doldur.
// Firebase Console > Project Settings > Your apps > Web app bölümünden al.
// =========================================================================

export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCK57MB3JbyqBuwY3CXz-1FliiubxYefKc",
  authDomain: "e-veresiye-a4cea.firebaseapp.com",
  projectId: "e-veresiye-a4cea",
  storageBucket: "e-veresiye-a4cea.firebasestorage.app",
  messagingSenderId: "9572698701",
  appId: "1:9572698701:web:445c62151d85b27d5dea04"
};

// Admin yetkisine sahip olacak e-posta adresleri (küçük harfle yaz).
// Bu e-postalarla giriş yapan kişi menü/fiyat değiştirdiğinde herkeste anında güncellenir.
// ÖNEMLİ: Aynı e-postayı Firebase Console > Firestore > Rules kısmına da yazmalısın.
export const ADMIN_EMAILS = [
  "mehmetemreu001@gmail.com"
];

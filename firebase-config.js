// KONFIGURASI FIREBASE UNTUK PT INI.
// Satu PT = satu project Firebase. Untuk PT baru, ganti SEMUA nilai di bawah dengan milik project baru.
// (Lihat PETUNJUK_PT_BARU.md)
window.FIREBASE_CONFIG = {
            apiKey: "AIzaSyAn0GEPGWMEmDslzabkHR2DAnDFctHRjDw",
            authDomain: "payroll-multisarana.firebaseapp.com",
            projectId: "payroll-multisarana",
            storageBucket: "payroll-multisarana.firebasestorage.app",
            messagingSenderId: "222267264541",
            appId: "1:222267264541:web:d175748e05ea7f5e5f80f4",
            measurementId: "G-TWBFQCSGY5"
        };

// Email SUPERUSER (boleh membuka menu Pengaturan PT dan Audit Log). Pakai huruf kecil semua.
// Harus sama dengan email di firestore.rules dan sudah dibuat di Firebase Authentication.
window.SUPERUSER_EMAILS = ["wilson230492@gmail.com"];

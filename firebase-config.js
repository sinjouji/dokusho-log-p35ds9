
// 2027/01/01
// FIREBASE-CONFIG.JS
// Firebase初期化
// Firestore + Authentication
//

window.firebaseReady = false;

window.firebaseReadyPromise = (async function(){

  console.log("🔥 firebase-config START");

  try{

    const {
      initializeApp
    } = await import(
      "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js"
    );

    const {
      getFirestore,
      doc,
      setDoc,
      getDoc
    } = await import(
      "https://www.gstatic.com/firebasejs/12.12.1/firebase-firestore.js"
    );

    // Authentication
    const {
      getAuth,
      GoogleAuthProvider,
      signInWithRedirect,
      getRedirectResult,
      onAuthStateChanged,
      signOut
    } = await import(
      "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js"
    );

    const firebaseConfig = {
      apiKey: "AIzaSyDvYzIGUPnflmLtQh0lGmtHprk6cetHeYE",
      authDomain: "myreadinglog-e0cc4.firebaseapp.com",
      projectId: "myreadinglog-e0cc4",
      storageBucket: "myreadinglog-e0cc4.firebasestorage.app",
      messagingSenderId: "1005754930934",
      appId: "1:1005754930934:web:cb92ea93a66245243cfed7",
      measurementId: "G-ES0WYH0VXY"
    };

    // Firebase
    const app = initializeApp(firebaseConfig);

    // Firestore
    const db = getFirestore(app);

    window.db = db;
    window.doc = doc;
    window.setDoc = setDoc;
    window.getDoc = getDoc;

    // Authentication
    const auth = getAuth(app);
    const googleProvider = new GoogleAuthProvider();

    window.auth = auth;
    window.googleProvider = googleProvider;
    window.signInWithRedirect = signInWithRedirect;
    window.getRedirectResult = getRedirectResult;
    window.onAuthStateChanged = onAuthStateChanged;
    window.signOut = signOut;

    window.firebaseReady = true;

    console.log("🔥 firebase-config END");

    return true;

  }catch(e){

    console.error(
      "Firebase初期化失敗",
      e
    );

    window.firebaseReady = false;

    throw e;

  }

})();


//
// 2027/01/01
// SECURE.JS
// Googleログイン・認証状態管理
//

// Firebaseの初期化完了を待ってから認証処理を開始
window.authReadyPromise = (async function(){

  try{

    await window.firebaseReadyPromise;

    const auth = window.auth;

    // Googleログインから戻ってきた場合の結果確認
    try{

      await window.getRedirectResult(auth);

    }catch(e){

      console.error(
        "Googleログイン結果の取得に失敗しました",
        e
      );

      window.authError = e;

    }

    // 現在のログイン状態を取得
    const user = await new Promise((resolve, reject)=>{

      let unsubscribe = null;

      unsubscribe = window.onAuthStateChanged(
        auth,

        user => {

          if(unsubscribe){
            unsubscribe();
          }

          resolve(user);

        },

        error => {

          if(unsubscribe){
            unsubscribe();
          }

          reject(error);

        }
      );

    });

    window.currentUser = user;

    // ログイン状態が変化したときの監視
    window.onAuthStateChanged(
      auth,
      user => {

        window.currentUser = user;

        console.log(
          user
            ? "Googleログイン中"
            : "未ログイン"
        );

      }
    );

    console.log(
      "認証状態の確認完了",
      user ? "ログイン済み" : "未ログイン"
    );

    return user;

  }catch(e){

    console.error(
      "認証初期化失敗",
      e
    );

    throw e;

  }

})();


//==============================
// Googleログイン
//==============================

window.loginWithGoogle = async function(){

  await window.firebaseReadyPromise;

  return window.signInWithRedirect(
    window.auth,
    window.googleProvider
  );

};


//==============================
// ログアウト
//==============================

window.logoutFromGoogle = async function(){

  await window.signOut(
    window.auth
  );

};

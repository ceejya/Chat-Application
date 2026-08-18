var provider = new firebase.auth.GoogleAuthProvider();




function signUpWithGoogle() {
    firebase.auth()
  .signInWithPopup(provider)
  .then((result) => {
    /** @type {firebase.auth.OAuthCredential} */
    var credential = result.credential;

    // This gives you a Google Access Token. You can use it to access the Google API.
    var token = credential.accessToken;
    // The signed-in user info.
    var user = result.user;
    // IdP data available in result.additionalUserInfo.profile.
    document.querySelector('.btn-text').innerHTML = 'Sign up with google'
    document.querySelector('.btn-text').disabled = false
    window.location.href = 'dashboard.html'
      // ...
  }).catch((error) => {
    // Handle Errors here.
    var errorCode = error.code;
    var errorMessage = error.message;
    // The email of the user's account used.
    var email = error.email;
    // The firebase.auth.AuthCredential type that was used.
    var credential = error.credential;
    document.querySelector('.btn-text').innerHTML = 'Sign up with google'
    document.querySelector('.btn-text').disabled = false
    alert(errorMessage)
    // ...
  });
    
}
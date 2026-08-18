const firebaseConfig = {
    apiKey: "AIzaSyB3d0gLIsACVeNsjRmXaf3FkT5d3OEptxM",
    authDomain: "chat-application-bdd32.firebaseapp.com",
    projectId: "chat-application-bdd32",
    storageBucket: "chat-application-bdd32.firebasestorage.app",
    messagingSenderId: "609088986932",
    appId: "1:609088986932:web:f14b4f8c35b28789504f61"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();


function sendResetLink() {
  

  let emailInput = document.getElementById('reset-email');
  let userEmail = emailInput.value.trim();

  
  if (!userEmail) {
    alert("Please enter your email address.");
  }else{
  // 2. Call Firebase's password reset function
  document.querySelector('.btn-submit').innerHTML = 'loading...'
  auth.sendPasswordResetEmail(userEmail)
    .then(() => {

      alert(`Password reset link sent to ${userEmail}! Check your inbox (and spam folder).`);
        document.querySelector('.btn-submit').innerHTML = 'Send Reset Link'
      emailInput.value = '';
    })
    .catch((error) => {
      // Handle common errors (e.g., user not found, invalid email)
      console.error("Error sending reset email:", error);
        document.querySelector('.btn-submit').innerHTML = 'loading...'
      if (error.code === 'auth/user-not-found') {
        alert("No account found with this email address.");
         document.querySelector('.btn-submit').innerHTML = 'Send Reset Link'
      } else if (error.code === 'auth/invalid-email') {
        alert("Please enter a valid email address.");
         document.querySelector('.btn-submit').innerHTML = 'Send Reset Link'
      } else {
        alert("Error: " + error.message);
         document.querySelector('.btn-submit').innerHTML = 'Send Reset Link'
      }
    })};
}

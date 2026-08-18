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



function loginButton() {
    let userEmail = document.getElementById('email').value.trim()
    let userPassword = document.getElementById('loginpassword').value.trim()

    document.getElementById('submit-btn').innerHTML = 'Loading...'
    document.getElementById('submit-btn').disabled = true
    auth.signInWithEmailAndPassword(userEmail, userPassword)
        .then((userCredential) => {

            var user = userCredential.user;
            alert('login successfull')
            document.getElementById('submit-btn').innerHTML = 'Log in'
            document.getElementById('submit-btn').disabled = false
            window.location.replace('dashboard.html')


        })
        .catch((error) => {
            var errorCode = error.code;
            var errorMessage = error.message;
            alert(error)
            document.getElementById('submit-btn').innerHTML = 'Loading..'
            document.getElementById('submit-btn').disabled = true

        });




}


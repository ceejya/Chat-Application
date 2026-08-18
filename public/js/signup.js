
// Your web app's Firebase configuration
 // Your web app's Firebase configuration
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
// firebase must be initialized too
// Initialize Firebase Authentication and get a reference to the service
const auth = firebase.auth();

function signUser() {

    let emails = email.value.trim()
    let passwords = password.value.trim()
    let fullNames = fullname.value.trim()
    let confirmPassword = confirmpassword.value.trim()
    let terms = checkbox.checked

    if (!emails || !passwords || !fullNames || !confirmPassword) {
        alert('all inputs are are mandatory')

    } else if (!terms) {
        alert('please agree to terms and condition')
    } else if(passwords !== confirmPassword) {
        alert('passwords must match')
    }
    else {
        document.querySelector('.loginbutton').innerHTML = 'loading...'
        document.querySelector('.loginbutton').innerHTML.disabled = false


        auth.createUserWithEmailAndPassword(emails, passwords)
            .then((userCredential) => {
                var user = userCredential.user;
                user.updateProfile({ 
                    displayName: `${fullNames}`,
                }).then(() => {
                    alert('user created successfully')
                    window.location = 'login.html' 
                    
                }).catch((error) => {
                    alert('user created successfully but failed to update user display name')
                    document.querySelector('.loginbutton').innerHTML = 'Create Account'
                   
                }); 

            })
            .catch((error) => {
                var errorCode = error.code;
                var errorMessage = error.message;
                alert(errorMessage)
                document.querySelector('.loginbutton').innerHTML = 'loading'
                

                
            });
    }


}
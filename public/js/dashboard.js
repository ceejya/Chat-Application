const firebaseConfig = {
    apiKey: "AIzaSyB3d0gLIsACVeNsjRmXaf3FkT5d3OEptxM",
    authDomain: "chat-application-bdd32.firebaseapp.com",
    projectId: "chat-application-bdd32",
    storageBucket: "chat-application-bdd32.firebasestorage.app",
    databaseURL: "https://chat-application-bdd32-default-rtdb.firebaseio.com",
    messagingSenderId: "609088986932",
    appId: "1:609088986932:web:f14b4f8c35b28789504f61"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const database = firebase.database();
let chatIndex = 0

function loguserout() {
    let canLogout = confirm('are you sure you want to log out?')

    if (canLogout) {
        auth.signOut().then(() => {
            window.location.href = 'signup.html'
        }).catch((error) => {
            alert(error.message)
        });

    }

}


function authenticateUser(params) {
    document.querySelector('.user-name').innerHTML = 'loading..'
    document.querySelector('.btn-send').disabled = true
    auth.onAuthStateChanged((user) => {
        if (user) {
            var uid = user.uid;

            let userName = document.querySelector('.user-name')// username
            let users = document.querySelector('.username')// logut username
          document.querySelector('.profile-pic').innerHTML = auth.currentUser.displayName.split(' ')[0][0].toUpperCase() + auth.currentUser.displayName.split(' ')[1][0].toUpperCase()


            userName.innerHTML = user.displayName
            users.innerHTML = user.displayName
            document.querySelector('.btn-send').disabled = false

        } else {
            window.location.href = 'signup.html'
            // User is signed out
            // ...
        }
    });

}
authenticateUser()



function sendButton() {
    let chatButtton = document.getElementById('sendButtonChat').value
    // let nameAlignment = sender.split(' ');

    // let avatarInitials = nameAlignment[0][0].toUpperCase();

    // if (nameAlignment.length > 1 && nameAlignment[1]) {
    //     avatarInitials += nameAlignment[1][0].toUpperCase();
    // }return




    if (!chatButtton) {
        alert('please type in a message')

    } else {
        database.ref(`chats/${chatIndex}`).set({
            sender: auth.currentUser ? auth.currentUser.displayName : 'Anonymous',
            message: chatButtton,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isDeleted: false,
            avatar: auth.currentUser.displayName.split(' ')[0][0].toUpperCase() + auth.currentUser.displayName.split(' ')[1][0].toUpperCase(),

        }).then(() => {

        }).catch((error) => {
            alert(error)

        })

    }

    document.getElementById('sendButtonChat').value = ''

}


function displayChats() {
    document.getElementById('messages').innerHTML = 'Loading...'



    database.ref('chats').on('value', (snapshot) => {
        const data = snapshot.val() || [];
        chatIndex = data.length

        document.getElementById('messages').innerHTML = ''

        if (data.length === 0) {
            document.getElementById('messages').innerHTML = 'No messages available'
        } else {
            data.forEach(({ sender, time, avatar, isDeleted, message }, i, arr) => {
                let isMyMessage = sender === auth.currentUser.displayName
                document.getElementById('messages').innerHTML += ` <div ondblclick="deleteMssg(${isMyMessage} , ${i})" class="msg ${isMyMessage ? 'mine' : ''} ">
          <div class="avatar c3"> ${avatar} </div>
          <div class="msg-body">
            <p class="msg-meta">
              <span class="msg-name">${sender.split(' ')[0]}</span>
              <span class="msg-time">${time}</span>
            </p>
            <div class="bubble">
             ${isDeleted ? '<i> This message has been deleted </i> ' : message}
            </div>
          </div>
        </div>`
            });
        }





    });

}

displayChats()

function deleteMssg(isMyMessage, index) {
    console.log(isMyMessage);
    
    if (!isMyMessage) {
        alert('message cant be deleted')
        return
    } 
    let confirmDelete = confirm("Are you sure you want to delete this message?");
    if (confirmDelete) 
    database.ref(`chats/${index}`).update({
        isDeleted: true
    }).then(() => {
        console.log(`Message at index ${index} marked as deleted.`);
    }).catch((error) => {
        console.error("Error deleting message:", error);
        alert("Failed to delete message: " + error.message);
    });

}

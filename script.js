import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
import { getDatabase, ref, set, get, child, push } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyBWkBak5FMNmsw6rsss12CDSsblkDeKruI",
    authDomain: "testeproject-11042.firebaseapp.com",
    databaseURL: "https://testeproject-11042-default-rtdb.firebaseio.com",
    projectId: "testeproject-11042",
    storageBucket: "testeproject-11042.firebasestorage.app",
    messagingSenderId: "51948812685",
    appId: "1:51948812685:web:21dd516f23eeb49fa5a5c4"
  };

//initialize firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

//add user
function addUser() {
    const usersRef = ref(db, 'users'); 
    const IdAdd = push(usersRef); // Generate a new unique key (id)

    set(IdAdd, {
        name: document.getElementById('r_name').value,
        email: document.getElementById('r_email').value,
        password: document.getElementById('r_password').value
    }).then(() => {
        alert('Sign up successful!');
        window.location.href = '/view/index.html';
    }).catch((error) => {
        alert('Error: ' + error);
    });
}
window.addUser = addUser;

//login user
function login() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const dbRef = ref(db, 'users');

    get(dbRef).then((snapshot) => {
        if (snapshot.exists()) {
            const users = snapshot.val();
            let loggedIn = false;

            for (const userId in users) {
                const user = users[userId];
                if (user.email === email && user.password === password) {
                    loggedIn = true;
                    alert('Login successful! Welcome, ' + user.name);
                    window.location.href = '/view/home.html';
                }
            }
            if (!loggedIn) {
                alert('Email or password is incorrect!');
            }
        } else {
            alert('No users found!');
        }
    }).catch((error) => {
        console.error(error);
        alert('Error: ' + error);
    });
}
window.login = login;


//read user
async function readUser() {
    const dbRef = ref(db);
    try {
        const snapshot = await get(child(dbRef, 'users'));
        if (snapshot.exists()) {
            console.log(snapshot.val());
    } else {
        console.log('No data available');
    } 
    } catch (error) {
        console.error('error:', error);
    }
}

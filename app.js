// // Firebase Config
// const firebaseConfig = {
//   apiKey: "YOUR_FIREBASE_API_KEY",
//   authDomain: "YOUR_PROJECT.firebaseapp.com",
//   projectId: "YOUR_PROJECT_ID",
// };

// firebase.initializeApp(firebaseConfig);
// const auth = firebase.auth();
// const db = firebase.firestore();

// // Elements
// const email = document.getElementById("email");
// const password = document.getElementById("password");
// const loginBtn = document.getElementById("login");
// const signupBtn = document.getElementById("signup");
// const logoutBtn = document.getElementById("logout");
// const authSection = document.getElementById("auth-section");
// const chatSection = document.getElementById("chat-section");
// const chatBox = document.getElementById("chat-box");
// const msgInput = document.getElementById("message");
// const sendBtn = document.getElementById("send");

// let currentUser = null;

// // Auth Handlers
// // loginBtn.onclick = () => {
// //   auth.signInWithEmailAndPassword(email.value, password.value)
// //     .catch(err => alert(err.message));
// // };

// signupBtn.onclick = () => {
//   auth.createUserWithEmailAndPassword(email.value, password.value)
//     .catch(err => alert(err.message));
// };

// logoutBtn.onclick = () => auth.signOut();

// auth.onAuthStateChanged(user => {
//   if (user) {
//     currentUser = user;
//     authSection.classList.add("hidden");
//     chatSection.classList.remove("hidden");
//     loadMessages();
//   } else {
//     currentUser = null;
//     authSection.classList.remove("hidden");
//     chatSection.classList.add("hidden");
//   }
// });

// // Load and Display Messages
// function loadMessages() {
//   db.collection("chats")
//     .where("uid", "==", currentUser.uid)
//     .orderBy("createdAt")
//     .onSnapshot(snapshot => {
//       chatBox.innerHTML = "";
//       snapshot.forEach(doc => {
//         const msg = doc.data();
//         const div = document.createElement("div");
//         div.classList.add("message", msg.sender === "user" ? "user" : "ai");
//         div.textContent = msg.text;
//         chatBox.appendChild(div);
//       });
//       chatBox.scrollTop = chatBox.scrollHeight;
//     });
// }

// // Send Message
// sendBtn.onclick = async () => {
//   const text = msgInput.value.trim();
//   if (!text) return;

//   msgInput.value = "";

//   // Save user message
//   await db.collection("chats").add({
//     uid: currentUser.uid,
//     text,
//     sender: "user",
//     createdAt: firebase.firestore.FieldValue.serverTimestamp(),
//   });

//   // Simulate AI reply (since no server)
//   const aiReply = await fakeAI(text);

//   await db.collection("chats").add({
//     uid: currentUser.uid,
//     text: aiReply,
//     sender: "ai",
//     createdAt: firebase.firestore.FieldValue.serverTimestamp(),
//   });
// };

// // Dummy AI (replace with your logic or local API)
// async function fakeAI(input) {
//   const replies = [
//     "That's an interesting idea! 💡",
//     "I like where you're going with that.",
//     "Can you tell me more about your target audience?",
//     "Sounds like a strong concept! 🚀",
//   ];
//   const rand = Math.floor(Math.random() * replies.length);
//   return replies[rand];
// }


// let emailEl = document.getElementById("email");
// let passwordEl = document.getElementById("password");

// let fb = firebase.auth()


// function signUp() {
//     auth
//     .createUserWithEmailAndPassword(emailEl.value, passwordEl.value)
//   .then((userCredential) => {
//     // Signed up 
//     var user = userCredential.user;
//     message.innerHTML = "sign In Seccessfully";
//     message.style.color = "green";
// })
//   .catch((error) => {
//     var errorCode = error.code;
//     var errorMessage = error.message;
//     message.innerHTML = errorCode + errorMessage;
//     message.style.color = "red";
// });
// }








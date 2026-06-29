import { auth, db } from "./firebase.js";
import { signInWithEmailAndPassword }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import { collection, getDocs }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

document.getElementById("loginBtn").onclick=async()=>{
 const email=document.getElementById("email").value;
 const password=document.getElementById("password").value;

 await signInWithEmailAndPassword(auth,email,password);

 document.getElementById("loginBox").classList.add("hidden");
 document.getElementById("dashboard").classList.remove("hidden");

 const snapshot=await getDocs(collection(db,"complaints"));
 let list=document.getElementById("complaintsList");

 snapshot.forEach(doc=>{
   let c=doc.data();
   list.innerHTML += `
   <div class="card">
     <h3>${c.complaintId}</h3>
     <p>${c.name}</p>
     <p>${c.place}</p>
   </div>`;
 });
};
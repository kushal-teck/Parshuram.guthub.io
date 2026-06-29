import { db } from "./firebase.js";
import { collection, addDoc, getDocs } 
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const submitBtn=document.getElementById("submitBtn");
const status=document.getElementById("status");

function generateComplaintId(num){
 return "BS-"+String(num).padStart(4,"0");
}

submitBtn.onclick=async()=>{
 let name=document.getElementById("name").value.trim();
 let fatherName=document.getElementById("fatherName").value.trim();
 let place=document.getElementById("place").value.trim();
 let mobile=document.getElementById("mobile").value.trim();
 let complaint=document.getElementById("complaint").value.trim();

 if(!name||!fatherName||!place||!complaint){
   status.innerText="सभी आवश्यक जानकारी भरें";
   return;
 }

 const snapshot=await getDocs(collection(db,"complaints"));
 const complaintId=generateComplaintId(snapshot.size+1);

 await addDoc(collection(db,"complaints"),{
   complaintId,name,fatherName,place,mobile,complaint,
   createdAt:new Date().toISOString()
 });

 status.innerText="Complaint Saved: "+complaintId;
};
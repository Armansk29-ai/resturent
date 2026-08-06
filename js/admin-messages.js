const messages = JSON.parse(
    localStorage.getItem("janataMessages")
) || [];

const badge = document.getElementById("sidebarMessageCount");

if (badge) {

    badge.textContent = messages.length;

}

document.addEventListener("DOMContentLoaded",()=>{

let messages=JSON.parse(

localStorage.getItem("janataMessages")

)||[];

const tbody=document.getElementById("messagesTable");

function loadMessages(list){

tbody.innerHTML="";

if(list.length===0){

tbody.innerHTML=`

<tr>

<td colspan="5">

No Messages Found

</td>

</tr>

`;

return;

}

list.reverse().forEach(msg=>{

tbody.innerHTML+=`

<tr>

<td>${msg.name}</td>

<td>${msg.email}</td>

<td>${msg.subject}</td>

<td>${msg.date}</td>

<td>

<button onclick="viewMessage(${msg.id})">

View

</button>

<button onclick="deleteMessage(${msg.id})">

Delete

</button>

</td>

</tr>

`;

});

}

loadMessages(messages);

window.viewMessage=function(id){

const msg=messages.find(m=>m.id===id);

alert(

"Name : "+msg.name+

"\n\nEmail : "+msg.email+

"\n\nSubject : "+msg.subject+

"\n\nMessage :\n"+msg.message

);

}

window.deleteMessage=function(id){

if(!confirm("Delete this message?"))

return;

messages=messages.filter(m=>m.id!==id);

localStorage.setItem(

"janataMessages",

JSON.stringify(messages)

);

loadMessages(messages);

}

document

.getElementById("messageSearch")

.addEventListener("keyup",function(){

const value=this.value.toLowerCase();

const result=messages.filter(msg=>

msg.name.toLowerCase().includes(value)||

msg.email.toLowerCase().includes(value)

);

loadMessages(result);

});

});
document.getElementById("contactForm")
.addEventListener("submit",function(e){

e.preventDefault();

const message={

id:Date.now(),

name:document.getElementById("name").value,

email:document.getElementById("email").value,

subject:document.getElementById("subject").value,

message:document.getElementById("message").value,

date:new Date().toLocaleString()

};

let messages=JSON.parse(

localStorage.getItem("janataMessages")

)||[];

messages.push(message);

localStorage.setItem(

"janataMessages",

JSON.stringify(messages)

);

alert("Message sent successfully!");

this.reset();

});
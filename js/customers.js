document.addEventListener("DOMContentLoaded",()=>{

const tbody=document.getElementById("customerTableBody");

const users=JSON.parse(localStorage.getItem("janataUsers"))||[];

const orders=JSON.parse(localStorage.getItem("janataOrders"))||[];

loadCustomers(users);

function loadCustomers(data){

tbody.innerHTML="";

data.forEach(user=>{

const totalOrders=orders.filter(order=>

order.customer &&
order.customer.email===user.email

).length;

tbody.innerHTML+=`

<tr>

<td>${user.fullName}</td>

<td>${user.email}</td>

<td>${user.phone}</td>

<td>${totalOrders}</td>

<td>

<button onclick="viewCustomer('${user.email}')">

View

</button>

<button onclick="deleteCustomer('${user.email}')">

Delete

</button>

</td>

</tr>

`;

});

}

window.deleteCustomer=function(email){

if(!confirm("Delete Customer?")) return;

let users=JSON.parse(localStorage.getItem("janataUsers"))||[];

users=users.filter(user=>user.email!==email);

localStorage.setItem(

"janataUsers",

JSON.stringify(users)

);

location.reload();

}

window.viewCustomer=function(email){

const user=users.find(u=>u.email===email);

alert(

"Name : "+user.fullName+

"\nEmail : "+user.email+

"\nPhone : "+user.phone+

"\nAddress : "+user.address

);

}

document.getElementById("customerSearch")

.addEventListener("keyup",function(){

const value=this.value.toLowerCase();

const result=users.filter(user=>

user.fullName.toLowerCase().includes(value)||

user.email.toLowerCase().includes(value)

);

loadCustomers(result);

});

});
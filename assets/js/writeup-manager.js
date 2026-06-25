/* ==========================
   WRITEUP CMS
========================== */

function addWriteup(){

const title =
document.getElementById(
"writeupTitle"
).value;

const platform =
document.getElementById(
"writeupPlatform"
).value;

const difficulty =
document.getElementById(
"writeupDifficulty"
).value;

const content =
document.getElementById(
"writeupContent"
).value;

if(title==="" || content===""){

alert("Fill all fields");

return;

}

let writeups =
JSON.parse(
localStorage.getItem("writeups")
) || [];

writeups.push({

id:Date.now(),

title,

platform,

difficulty,

content,

date:new Date().toLocaleDateString()

});

localStorage.setItem(

"writeups",

JSON.stringify(writeups)

);

loadWriteups();

alert("Writeup Published");

document.getElementById(
"writeupTitle"
).value="";

document.getElementById(
"writeupPlatform"
).value="";

document.getElementById(
"writeupContent"
).value="";

}

function loadWriteups(){

const writeups =
JSON.parse(
localStorage.getItem("writeups")
) || [];

const list =
document.getElementById(
"writeupList"
);

if(!list) return;

list.innerHTML="";

writeups.reverse().forEach(w=>{

list.innerHTML += `

<div class="dash-card">

<h2>${w.title}</h2>

<p>${w.platform}</p>

<p>${w.difficulty}</p>

<p>${w.content}</p>

<small>${w.date}</small>

<br><br>

<button
onclick="deleteWriteup(${w.id})">

Delete

</button>

</div>

`;

});

}

function deleteWriteup(id){

let writeups =
JSON.parse(
localStorage.getItem("writeups")
) || [];

writeups =
writeups.filter(
w=>w.id!==id
);

localStorage.setItem(

"writeups",

JSON.stringify(writeups)

);

loadWriteups();

}
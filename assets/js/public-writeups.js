console.log("public-writeups.js loaded");

function showWriteups(){
console.log("showWriteups running");

const writeups =
JSON.parse(localStorage.getItem("writeups")) || [];

console.log(writeups);




const container =
document.getElementById(
"publicWriteups"
);

if(!container) return;

container.innerHTML="";

if(writeups.length===0){

container.innerHTML=`

<div class="card">

<h2>

No Writeups Yet

</h2>

</div>

`;

return;

}

writeups.reverse().forEach(w=>{

container.innerHTML += `

<div class="card writeup-card">

<div class="writeup-tag">

${w.platform}

</div>

<h2>

${w.title}

</h2>

<p>

${w.content}

</p>

<div class="difficulty">

${w.difficulty}

</div>

<div class="blog-meta">

${w.date}

</div>

</div>

`;

});

}

document.addEventListener(
"DOMContentLoaded",
showWriteups
);
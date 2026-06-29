let btn=document.querySelector(".btn");
let body=document.querySelector("body");

btn.addEventListener("click",()=>{
const r=Math.floor(Math.random()*256);
const g=Math.floor(Math.random()*256);
const b=Math.floor(Math.random()*256);

body.style.backgroundColor= `rgb(${r},${g},${b})`;
})


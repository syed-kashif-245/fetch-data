let a=document.querySelector('ul');
let count=0;
document.querySelector("button").addEventListener("click", async () => {
  let response = await fetch("https://jsonplaceholder.typicode.com/users");
  let data = await response.json();
 let b= document.createElement('li');
 b.innerText=data[count].name;
 a.appendChild(b);
 count++;
});
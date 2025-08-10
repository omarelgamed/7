
let container = document.getElementById("container");


let h2 = document.createElement("h2");
h2.textContent = "Welcome to JavaScript DOM!";


let p = document.createElement("p");
p.textContent = "JavaScript DOM is NICE.";

let img = document.createElement("img");
img.src = "background.remove.png"; 
img.alt = "About Image";
img.style.width = "200px"; 



container.appendChild(h2);
container.appendChild(p);
container.appendChild(img);

// ------------------- 1 --------------------------
// 1. What is the node type of firstChild of root node?
console.log(document.firstChild.nodeType)
// 2. if node type is an HTML node, display "Hello, HTML node", otherwise ,display "Hello, any node"
if (document.firstChild.nodeType === 1) {
  console.log("Hello, HTML node")
} else {
  console.log("Hello, any node")
}  

// ------------------- 2 --------------------------

const div = document.getElementById("demo");
const p = document.createElement("p");
div.appendChild(p);
p.setAttribute("format","italic");

const Text1 = document.createElement("p");
Text1.innerHTML = "<i>Sample Italic Text</i>";

const Text2 = document.createElement("p");
textText.innerText = "<i>Sample Italic Text</i>";
 
const Text3 = document.createElement("p");
contentText.textContent = "<i>Sample Italic Text</i>";
 
const demoDiv = document.getElementById("demo");
demoDiv.appendChild(p);
demoDiv.appendChild(Text1);
demoDiv.appendChild(Text2);
demoDiv.appendChild(Text3);
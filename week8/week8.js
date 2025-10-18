// ------------------- 1 --------------------------
const addButton = document.getElementById('add')
addButton.addEventListener("click", () =>{
    box.classList.add('bordered');
})
 
const removeButton = document.getElementById('remove')
removeButton.addEventListener("click", () =>{
    box.classList.remove('bordered');
})
 
const toggleButton = document.getElementById('toggle');
toggleButton.addEventListener("click", () => {
    box.classList.toggle('bordered');
});

// ------------------- 2 --------------------------
const box = document.getElementById("box");
const buttons = document.querySelectorAll('button[data-color]');
 
buttons.forEach(button => {
  button.onclick = () => {
    box.style.backgroundColor = button.dataset.color;
    box.textContent = button.dataset.color.toUpperCase();
  };
});
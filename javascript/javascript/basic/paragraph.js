// create a new paragraph and appened it to the body
const newParagraph = document.createElement("p");
newParagraph.textContent = "This is a new paragraph added by JavaScript.";
document.body.appendChild(newParagraph);

// Add on event listener
newParagraph.addEventListener("click", () =>{
    alert('Div clicked!');
});
//Declaring all my variables...
const inputField = document.getElementById("inputField");
const toDoBtn = document.getElementById("btn");
const toDoContainer = document.getElementById("toDoContainer");

//Add Eventlistener to my button
toDoBtn.addEventListener("click", (event) => {
    event.preventDefault();

    //create a new paragraph.
    let paragraph = document.createElement("p")
    //for the paagraph to carry it's css styling...
    paragraph.classList.add("paragraph-style")

    //Make the paragraph come from the input text.
    paragraph.innerText = inputField.value;
    
    //the the text to be empty
    inputField.value = "";

    //still don't understand what this appendchild does, but ohh well...
    toDoContainer.appendChild(paragraph);

    //to add the cancle out completed tasks
    paragraph.addEventListener("click", () => {
        paragraph.style.textDecoration = "line-through";
    });
    
    //to remove completed or uncompleted tasks
    paragraph.addEventListener("dblclick", () => {
        toDoContainer.removeChild(paragraph);
    })

});
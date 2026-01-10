const notesContainer = document.querySelector(".notes-container");
const createBtn = document.querySelector(".btn");
let notes = document.querySelectorAll(".input-box");

function showNotes() {
    notesContainer.innerHTML = localStorage.getItem("notes");

}
showNotes();

function updateStorage() {
    localStorage.setItem("notes", notesContainer.innerHTML);
}

createBtn.addEventListener("click", () => {
    let inputBox = document.createElement("p");
    let img = document.createElement("img");

    inputBox.className = "input-box relative w-full max-w-[500px] min-h-[150px] bg-white text-[#333] p-5 my-5 outline-none rounded-md";
    inputBox.setAttribute("contenteditable", "true");
    img.src = "images/delete.png";
    img.className = "w-[25px] absolute bottom-[15px] right-[15px] cursor-pointer"

    notesContainer.appendChild(inputBox).appendChild(img);
});
notesContainer.addEventListener("click", function(e){
    if(e.target.tagName ==="IMG") {
        e.target.parentElement.remove();
        updateStorage();
    }
    else if(e.target.tagName ==="P") {
        notes = document. querySelectorAll(".input-box");
        notes.forEach(nt=> {
            nt.onkeyup = function() {
                updateStorage();
            }
        })
    }
})

document.addEventListener("keydown", event => {
    if(event.key === "Enter") {
        document.execCommand("insertLineBreak");
        event.preventDefault();
    }
});
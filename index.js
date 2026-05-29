const inputBox = document.getElementById("input-box")
const listContainer = document.getElementById("list-container")



function addTask() {
    if (inputBox.value === '') {
        alert("you must write something");
    }
    else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);

        let editBtn = document.createElement("button");
        editBtn.innerHTML = "Edit";
        editBtn.classList.add("edit-btn");
        li.appendChild(editBtn);


        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }

    inputBox.value = '';
    saveData();
}

listContainer.addEventListener("click", function (e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData();
    }

    else if (e.target.classList.contains("edit-btn")) {
        let li = e.target.parentElement;

        let newText = prompt(
            "Edit your task:",
            li.firstChild.textContent
        );

        if (newText !== null && newText.trim() !== "") {
            li.firstChild.textContent = newText;
            saveData();
        }
    }

    else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
    }

}, false);



function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
    listContainer.innerHTML = localStorage.getItem("data");
}

showTask();


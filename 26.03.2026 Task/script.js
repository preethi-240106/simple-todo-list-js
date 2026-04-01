function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();
    if (taskText === "") return;

    let ul = document.getElementById("taskList");

    let li = document.createElement("li");

    // left side : checkbox + text
    let left = document.createElement("div");
    left.className = "task-left";

    let checkbox = document.createElement("div");
    checkbox.className = "checkbox";

    let span = document.createElement("span");
    span.innerText = taskText;

    // Happy Emoji
    let emoji = document.createElement("span");
    emoji.innerText = "";
    emoji.style.marginLeft = "5px";

    // Checkbox click event
    checkbox.onclick = function () {
        checkbox.classList.toggle("checked");
        span.classList.toggle("completed");

        if (checkbox.classList.contains("checked")) {
            emoji.innerText = "😄";  // Happy emoji
        } else {
            emoji.innerText = "";
        }
    };

    left.appendChild(checkbox);
    left.appendChild(span);
    left.appendChild(emoji);

    // delete button
    let del = document.createElement("button");
    del.className = "delete-btn";
    del.innerHTML = "❌";

    del.onclick = function () {
        li.remove();
    };

    li.appendChild(left);
    li.appendChild(del);

    ul.appendChild(li);

    input.value = "";
}
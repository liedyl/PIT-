const API = "http://localhost:3000/students";

// LOAD
function loadStudents() {
    fetch(API)
    .then(res => res.json())
    .then(data => {
        const list = document.getElementById("list");
        list.innerHTML = "";

        data.forEach(s => {
            const li = document.createElement("li");

            li.innerHTML = `
                ${s.name} - ${s.course}
                <button onclick="edit(${s.id})">Edit</button>
                <button onclick="del(${s.id})">Delete</button>
            `;

            list.appendChild(li);
        });
    });
}

// ADD
function addStudent() {
    fetch(API, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            name: document.getElementById("name").value,
            course: document.getElementById("course").value
        })
    }).then(loadStudents);
}

// DELETE
function del(id) {
    fetch(`${API}/${id}`, { method: "DELETE" })
    .then(loadStudents);
}

// UPDATE
function edit(id) {
    const name = prompt("New name:");
    const course = prompt("New course:");

    fetch(`${API}/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ name, course })
    }).then(loadStudents);
}

loadStudents();
let notes = [];
let editingIndex = -1;

// Simulated login system
function register() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user && pass) {
    localStorage.setItem("user", user);
    localStorage.setItem("pass", pass);

    alert("Account created successfully! Logging in...");

    login();
  } else {
    alert("Please fill in both username and password.");
  }
}


function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  const storedUser = localStorage.getItem("user");
  const storedPass = localStorage.getItem("pass");

  if (user === storedUser && pass === storedPass) {
    document.getElementById("auth-container").classList.add("hidden");
    document.getElementById("app-container").classList.remove("hidden");

    alert("Account created successfully! Logging in...");
    appContainer.classList.add("animated");
    loadNotes();
  } else {
    alert ("Login failed.");
  }
}

// Note functions
function addNote() {
  const topic = document.getElementById("topic").value;
  const date = document.getElementById("date").value;
  const content = document.getElementById("content").value;

  if (topic && date && content) {
    if (editingIndex >= 0) {
      notes[editingIndex] = { topic, date, content };
      editingIndex = -1;
    } else {
      notes.push({ topic, date, content });
    }
    saveNotes();
    displayNotes();
    clearForm();
  }
}

function editNote(index) {
  const note = notes[index];
  document.getElementById("topic").value = note.topic;
  document.getElementById("date").value = note.date;
  document.getElementById("content").value = note.content;
  editingIndex = index;
}

function deleteNote(index) {
  notes.splice(index, 1);
  saveNotes();
  displayNotes();
}

function searchNotes() {
  const search = document.getElementById("search").value.toLowerCase();
  const filtered = notes.filter(n =>
    n.topic.toLowerCase().includes(search) ||
    n.content.toLowerCase().includes(search)
  );
  displayNotes(filtered);
}

function clearForm() {
  document.getElementById("topic").value = "";
  document.getElementById("date").value = "";
  document.getElementById("content").value = "";
}

function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function loadNotes() {
  const storedNotes = JSON.parse(localStorage.getItem("notes"));
  if (storedNotes) notes = storedNotes;
  displayNotes();
}

function displayNotes(displayList = notes) {
  const notesDiv = document.getElementById("notes");
  notesDiv.innerHTML = "";

  displayList.forEach((note, index) => {
    const div = document.createElement("div");
    div.className = "note";
    div.innerHTML = `
      <h3>${note.topic}</h3>
      <small>${note.date}</small>
      <p>${note.content}</p>
      <div class="note-buttons">
        <button onclick="editNote(${index})">Edit</button>
        <button onclick="deleteNote(${index})">Delete</button>
      </div>
    `;
    notesDiv.appendChild(div);
  });
}

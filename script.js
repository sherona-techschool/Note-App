// const popup = document.getElementById("popup");
// const notesContainer = document.getElementById("notesContainer");

// const colors = [
//     "color-1",
//     "color-2",
//     "color-3",
//     "color-4",
//     "color-5",
//     "color-6",
// ];

// function openPopup() {
//     popup.style.display = "flex";
// }

// function closePopup() {
//     popup.style.display = "none";
// }

// function addNote() {
//     const title = document.getElementById("noteTitle").value;
//     const text = document.getElementById("noteText").value;

//     if (title.trim() === "" || text.trim() === "") {
//         alert("Please fill all fields");
//         return;
//     }

//     const randomColor = colors[Math.floor(Math.random() * colors.length)];

//     const date = new Date().toLocaleDateString("en-GB", {
//         day: "numeric",
//         month: "long",
//         year: "numeric",
//     });

//     const note = document.createElement("div");

//     note.className = `note-card ${randomColor}`;

//     note.innerHTML = `

//         <div class="corner"></div>

//         <div class="note-top">
//           <div class="date">📅 ${date}</div>
//           <div class="pin">📌</div>
//         </div>

//         <div class="note-title">
//           ${title}
//         </div>

//         <div class="note-text">
//           ${text}
//         </div>

//         <button class="delete-btn">
//           🗑️
//         </button>

//       `;

//     note
//         .querySelector(".delete-btn")
//         .addEventListener("click", () => note.remove());

//     notesContainer.prepend(note);

//     document.getElementById("noteTitle").value = "";
//     document.getElementById("noteText").value = "";

//     closePopup();
// }

const popup = document.getElementById("popup");
const notesContainer = document.getElementById("notesContainer");

const API = "http://localhost:5000/api/notes";

const colors = ["color-1", "color-2", "color-3", "color-4","color-5","color-6",];

// Open Popup
function openPopup() {
  popup.style.display = "flex";
}

// Close Popup
function closePopup() {
  popup.style.display = "none";
}

// Load Notes
async function loadNotes() {
  try {
    const res = await fetch(API);
    const notes = await res.json();

    notesContainer.innerHTML = "";

    notes.forEach((item) => {
      const randomColor = colors[Math.floor(Math.random() * colors.length)];

      const date = new Date(item.createdAt).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });

      const note = document.createElement("div");

      note.className = `note-card ${randomColor}`;

      note.innerHTML = `
        <div class="corner"></div>

        <div class="note-top">
          <div class="date">📅 ${date}</div>
          <div class="pin">📌</div>
        </div>

        <div class="note-title">
          ${item.title}
        </div>

        <div class="note-text">
          ${item.content}
        </div>

        <button class="delete-btn">
          🗑️
        </button>
      `;

      note
        .querySelector(".delete-btn")
        .addEventListener("click", () => deleteNote(item.id));

      notesContainer.prepend(note);
    });
  } catch (error) {
    console.log(error);
  }
}

// Add Note
async function addNote() {
  const title = document.getElementById("noteTitle").value;
  const text = document.getElementById("noteText").value;

  if (title.trim() === "" || text.trim() === "") {
    alert("Please fill all fields");
    return;
  }

  try {
    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: title,
        content: text,
      }),
    });

    document.getElementById("noteTitle").value = "";
    document.getElementById("noteText").value = "";

    closePopup();

    loadNotes();
  } catch (error) {
    console.log(error);
  }
}

// Delete Note
async function deleteNote(id) {
  try {
    await fetch(`${API}/${id}`, {
      method: "DELETE",
    });

    loadNotes();
  } catch (error) {
    console.log(error);
  }
}

// Load Notes When Page Opens
loadNotes();

const noteArea = document.getElementById("note-area");

const savedNotes = localStorage.getItem("notes");
if (savedNotes) {
    noteArea.value = savedNotes;
}

noteArea.addEventListener("input", () => {
    localStorage.setItem("notes", noteArea.value);
});

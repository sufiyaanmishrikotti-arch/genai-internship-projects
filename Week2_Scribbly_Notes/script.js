
function generateNotes() {
    const title = document.getElementById("noteTitle").value;
    const content = document.getElementById("noteContent").value;
    const fontStyle = document.getElementById("fontStyle").value;
    const paperStyle = document.getElementById("paperStyle").value;
    const textColor = document.getElementById("textColor").value;

    document.getElementById("previewTitle").textContent =
        title || "Your Notes Title";

    document.getElementById("previewContent").textContent =
        content || "Your handwritten notes will appear here.";

    const notebook = document.getElementById("notebook");

    notebook.className = "paper " + paperStyle;
    notebook.style.color = textColor;

    if (fontStyle === "cursive") {
        notebook.style.fontFamily = "cursive";
    } else if (fontStyle === "serif") {
        notebook.style.fontFamily = "Georgia, serif";
    } else {
        notebook.style.fontFamily = "Comic Sans MS, cursive";
    }
}

function clearNotes() {
    document.getElementById("noteTitle").value = "";
    document.getElementById("noteContent").value = "";

    document.getElementById("fontStyle").value = "cursive";
    document.getElementById("paperStyle").value = "lined";
    document.getElementById("textColor").value = "#234b86";

    generateNotes();
}

generateNotes();
function saveNotes() {
    const notes = {
        title: document.getElementById("noteTitle").value,
        content: document.getElementById("noteContent").value,
        fontStyle: document.getElementById("fontStyle").value,
        paperStyle: document.getElementById("paperStyle").value,
        textColor: document.getElementById("textColor").value
    };

    localStorage.setItem("savedNotes", JSON.stringify(notes));

    alert("Your notes have been saved!");
}

function loadNotes() {
    const saved = localStorage.getItem("savedNotes");

    if (!saved) {
        alert("No saved notes found!");
        return;
    }

    const notes = JSON.parse(saved);

    document.getElementById("noteTitle").value = notes.title;
    document.getElementById("noteContent").value = notes.content;
    document.getElementById("fontStyle").value = notes.fontStyle;
    document.getElementById("paperStyle").value = notes.paperStyle;
    document.getElementById("textColor").value = notes.textColor;

    generateNotes();

    alert("Your notes have been loaded!");
}
function downloadNotes() {
    const title = document.getElementById("noteTitle").value;
    const content = document.getElementById("noteContent").value;

    const text = title + "\n\n" + content;

    const file = new Blob([text], { type: "text/plain" });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = (title || "my-notes") + ".txt";

    link.click();

    URL.revokeObjectURL(link.href);
}
function updateWordCount() {
    const content = document.getElementById("noteContent").value.trim();

    const words = content === "" ? 0 : content.split(/\s+/).length;

    document.getElementById("wordCount").textContent =
        "Word Count: " + words;
}

document.getElementById("noteContent").addEventListener(
    "input",
    updateWordCount
);

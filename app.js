// Get elements
var editor = document.getElementById("editor");
var boldBtn = document.getElementById("boldBtn");
var italicBtn = document.getElementById("italicBtn");
var underlineBtn = document.getElementById("underlineBtn");
var editBtn = document.getElementById("editBtn");
var deleteBtn = document.getElementById("deleteBtn");
var colorBtn = document.getElementById("colorBtn");
var colorPicker = document.getElementById("colorPicker");
var fontSize = document.getElementById("fontSize");
var fontFamily = document.getElementById("fontFamily");

// Bold button
boldBtn.onclick = function() {
    if (editor.style.fontWeight === "bold") {
        editor.style.fontWeight = "normal";
    } else {
        editor.style.fontWeight = "bold";
    }
};

// Italic button
italicBtn.onclick = function() {
    if (editor.style.fontStyle === "italic") {
        editor.style.fontStyle = "normal";
    } else {
        editor.style.fontStyle = "italic";
    }
};

// Underline button
underlineBtn.onclick = function() {
    if (editor.style.textDecoration === "underline") {
        editor.style.textDecoration = "none";
    } else {
        editor.style.textDecoration = "underline";
    }
};
// Edit button: focus on editor to edit
editBtn.onclick = function() {
    editor.focus();
};

// Delete button: clear editor content
deleteBtn.onclick = function() {
    editor.value = "";
    editor.style.fontWeight = "normal";
    editor.style.fontStyle = "normal";
    editor.style.textDecoration = "none";
    editor.style.color = "#3b4d24";
    editor.style.fontSize = "16px";
    editor.style.fontFamily = "Segoe UI, Arial, sans-serif";
};

// Font color
colorBtn.onclick = function() {
    colorPicker.classList.remove("d-none"); // show color picker
    colorPicker.click(); // open color picker
};

colorPicker.onchange = function() {
    editor.style.color = colorPicker.value; // apply selected color
    colorPicker.classList.add("d-none"); // hide color picker
};

// Font size
fontSize.onchange = function() {
    if (fontSize.value !== "") {
        editor.style.fontSize = fontSize.value;
    }
};

// Font family
fontFamily.onchange = function() {
    if (fontFamily.value !== "") {
        editor.style.fontFamily = fontFamily.value;
    }
};

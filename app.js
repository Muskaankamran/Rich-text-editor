var editor = document.getElementById("editor");
var boldBtn = document.getElementById("boldBtn");
var italicBtn = document.getElementById("italicBtn");
var underlineBtn = document.getElementById("underlineBtn");

var colorBtn = document.getElementById("colorBtn");
var colorPicker = document.getElementById("colorPicker");

var fontSize = document.getElementById("fontSize");
var fontFamily = document.getElementById("fontFamily");

boldBtn.onclick = function () {
    if (editor.style.fontWeight === "bold") {
        editor.style.fontWeight === "normal"
    } else {
        editor.style.fontWeight = "bold";
    }
};
italicBtn.onclick = function () {
    if (editor.style.fontStyle === "italic") {
        editor.style.fontStyle = "normal";
    } else {
        editor.style.fontStyle = "italic";
    }
};
underlineBtn.onclick = function () {
    if (editor.style.textDecoration === "underline") {
        editor.style.textDecoration = "none";
    } else {
        editor.style.textDecoration = "underline";
    }
};
colorBtn.onclick = function () {
    colorPicker.classList.remove("hidden");
    colorPicker.click();
};

colorPicker.onchange = function () {
    editor.style.color = colorPicker.value;
    colorPicker.classList.add("hidden");
};
fontSize.onchange = function () {
    if (fontSize.value !== "") {
        editor.style.fontSize = fontSize.value;
    }
};
fontFamily.onchange = function () {
    if (fontFamily.value !== "") {
        editor.style.fontFamily = fontFamily.value;
    }
};
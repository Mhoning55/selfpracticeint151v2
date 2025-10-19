document.addEventListener("DOMContentLoaded", () => {
    const saveBg = localStorage.getItem("bgColor");
    const saveFont = localStorage.getItem("fontColor");
    const saveSize = localStorage.getItem("fontSize");

    if(saveBg) document.body.style.backgroundColor = saveBg;
    if(saveFont) document.body.style.color = saveFont;
    if(saveSize) document.body.style.fontSize = saveSize;

    if(saveBg) document.getElementById("bgColor").value = saveBg;
    if(saveFont) document.getElementById("fontColor").value = saveFont;
    if(saveSize) document.getElementById("fontSize").value = saveSize;
});

function applyFontSize(size) {
    if(size === "small") document.body.style.fontSize = "14px";
    else if(size === "medium") document.body.style.fontSize = "18px";
    else if(size === "large") document.body.style.fontSize = "22px";
}

document.getElementById("saveBtn").addEventListener("click", () => {
    const bgColor = document.getElementById("bgColor").value;
    const fontColor = document.getElementById("fontColor").value;
    const fontSize = document.getElementById("fontSize").value;

    localStorage.setItem("bgColor", bgColor);
    localStorage.setItem("fontColor", fontColor);
    localStorage.setItem("fontSize", fontSize);

    document.body.style.backgroundColor = bgColor;
    document.body.style.color = fontColor;
    document.body.style.fontSize = fontSize;

    alert("บันทึกการตั้งค่า")
});

document.getElementById("resetBtn").addEventListener("click", () => {
    localStorage.clear();
    location.reload();
});
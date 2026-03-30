
const headline = document.getElementById("user-header");
headline.contentEditable = "true";

const savedHeadline = localStorage.getItem("headline");
if (savedHeadline) {
    headline.textContent = savedHeadline;
}

headline.addEventListener("input", () => {
    localStorage.setItem("headline", headline.textContent);
});




const modal = document.getElementById("link-modal");
const openBtn = document.getElementById("open-modal-btn");
const closeBtn = document.getElementById("close-modal-btn");
const saveBtn = document.getElementById("save-link-btn");

const defaultLinks = [
    { name: "Google", url: "https://www.google.com/" },
    {
        name: "Notion",
        url: "https://qlok.notion.site/SUT25-217a11b2b40c8087bf0ccd1fb2f31886",
    },
    { name: "YouTube", url: "https://www.youtube.com/" },
];
let myLinks =
    JSON.parse(localStorage.getItem("dashboardLinks")) || defaultLinks;

function displayLinks() {
    const existingBoxes = document.querySelectorAll(".link-box");
    existingBoxes.forEach((box) => {
        box.remove();
    });

    myLinks.forEach((link, index) => {
        const div = document.createElement("div");
        div.classList.add("link-box");

        const aLink = document.createElement("a");
        aLink.href = link.url;
        aLink.target = "_blank";
        aLink.textContent = link.name;

        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("delete-btn");

        const minusSpan = document.createElement("span");
        minusSpan.classList.add("minus");

        deleteBtn.append(minusSpan);
        div.append(aLink, deleteBtn);

        deleteBtn.addEventListener("click", () => {
            myLinks.splice(index, 1);
            localStorage.setItem("dashboardLinks", JSON.stringify(myLinks));
            displayLinks();
        });

        openBtn.before(div);
    });
}

saveBtn.addEventListener("click", () => {
    const nameInput = document.getElementById("link-name");
    const urlInput = document.getElementById("link-url");

    if (nameInput.value && urlInput.value) {
        const newLink = {
            name: nameInput.value,
            url: urlInput.value,
        };

        myLinks.push(newLink);

        localStorage.setItem("dashboardLinks", JSON.stringify(myLinks));

        displayLinks();
        modal.style.display = "none";

        nameInput.value = "";
        urlInput.value = "";
    } else {
        alert("Fyll i både namn och adress!");
    }
});

openBtn.addEventListener("click", () => {
    modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

displayLinks();

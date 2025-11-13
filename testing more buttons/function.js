document.getElementsByClassName("Btn")

const title = document.getElementById("title");
const button = document.getElementById("changeBtn");
const darkbtn = document.getElementById("Themetoggle")
let darkMode = false;

button.addEventListener("click", () => {
  title.textContent = "Hello! :D";
  title.style.color ="red";
});

document.getElementById('redBtn').onclick = function() {
    alert('Why did you click on this? :[');
};



function changeMode() {
darkMode = !darkMode;
 if (!darkMode) {
    document.body.style.background = "Black";
    document.body.style.color = "White";
} else {
    document.body.style.background = "White";
    document.body.style.color = "Black";
  
}
};

darkbtn.addEventListener("click", changeMode)
changeMode()
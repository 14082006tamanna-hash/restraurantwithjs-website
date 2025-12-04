// ------------------------------
// 1) Navbar color change on scroll
// ------------------------------
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 50) {
    header.style.background = "rgba(0,0,0,0.9)";
  } else {
    header.style.background = "rgba(0,0,0,0.7)";
  }
});


// ------------------------------
// 2) Auto typing effect for heading
// ------------------------------
let text = "Welcome to Masterchef";
let index = 0;
let heading = document.querySelector(".kitchen h1");
heading.textContent = "";

function typeText() {
  if (index < text.length) {
    heading.textContent += text[index];
    index++;
    setTimeout(typeText, 80);
  }
}
typeText();


// ------------------------------
// 3) Menu item click → show item name below
// ------------------------------
const dishes = document.querySelectorAll(".dish");

// Message display box
let msgBox = document.createElement("div");
msgBox.style.color = "#ffcc00";
msgBox.style.marginTop = "15px";
msgBox.style.fontSize = "20px";
document.querySelector(".menu").append(msgBox);

dishes.forEach(dish => {
  dish.addEventListener("click", () => {
    let name = dish.querySelector("h3").textContent;
    msgBox.textContent = `${name} selected!`;
  });
});


// ------------------------------
// 4) Smooth scroll on clicking Sign-In in navbar
// ------------------------------
document.querySelector("a[href='#signin']").addEventListener("click", (e) => {
  e.preventDefault();
  document.querySelector("#signin").scrollIntoView({ behavior: "smooth" });
});


// ------------------------------
// 5) Login button → loading + success
// ------------------------------
const form = document.querySelector("form");
const loginBtn = document.querySelector("button");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  loginBtn.textContent = "Processing...";
  loginBtn.style.background = "#c9a200";

  setTimeout(() => {
    loginBtn.textContent = "Login";
    loginBtn.style.background = "#e6b800";
    alert("Login Successful!");
  }, 1000);
});





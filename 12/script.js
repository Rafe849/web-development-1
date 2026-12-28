const menu = document.getElementById("menu");
const nav = document.getElementById("nav");

menu.onclick = () => nav.classList.toggle("show");

document.getElementById("contactForm").onsubmit = function(e) {
  e.preventDefault();
  document.getElementById("message").textContent = "Thank you! Your message is ready.";
  this.reset();
};

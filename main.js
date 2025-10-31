document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".icon-hamburger");
  const menu = document.querySelector(".unorderedList");
  const logo = document.querySelector(".logo");

  hamburger.addEventListener("click", (e) => {
    e.preventDefault();
    hamburger.classList.toggle("active");
    menu.classList.toggle("active");
    logo.classList.toggle("active");
    document.body.style.overflow = hamburger.classList.contains("active")
      ? "hidden"
      : "";
  });
});

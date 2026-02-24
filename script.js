const menutoggle = document.getElementById("menu-toggle");
const navlinks = document.getElementById("nav-links");

menutoggle.addEventListener("click", () => {
    navlinks.classList.toggle("active");
});
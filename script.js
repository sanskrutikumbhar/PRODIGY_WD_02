// Get the navigation bar
var navbar = document.getElementById("navbar");

// Change the navigation bar color when scrolling
window.onscroll = function () {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
};

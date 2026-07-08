const buttons = document.querySelectorAll("button");

// Add click event to each button
buttons.forEach((button) => {
    button.addEventListener("click", () => {

        // Find the book title from the same content box
        const bookTitle = button.parentElement.querySelector("h2").innerText;

        // Show alert message
        alert(`${bookTitle} has been added to your cart!`);
    });
});


// Navigation active effect
const navLinks = document.querySelectorAll("#navitems a");

navLinks.forEach((link) => {
    link.addEventListener("mouseenter", () => {
        link.style.color = "red";
        link.style.transition = "0.3s";
    });

    link.addEventListener("mouseleave", () => {
        link.style.color = "#535151";
    });
});


// Image click effect
const images = document.querySelectorAll("img[id^='img']");

images.forEach((image) => {
    image.addEventListener("click", () => {
        image.style.transform = "scale(1.15)";

        setTimeout(() => {
            image.style.transform = "scale(1)";
        }, 500);
    });
});


// Smooth scroll to top when logo is clicked
const logo = document.getElementById("mainlogo");

logo.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
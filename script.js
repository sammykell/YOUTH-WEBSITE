// ========================================
// WCCRM OGBOR HILL YOUTHS
// WEBSITE JAVASCRIPT
// ========================================


// 1. MOBILE NAVIGATION MENU

const menuBtn = document.getElementById("menu-btn");
const navbar = document.querySelector(".navbar");

if (menuBtn && navbar) {

    menuBtn.addEventListener("click", function () {

        navbar.classList.toggle("active");

        // Change menu icon
        const icon = menuBtn.querySelector("i");

        if (navbar.classList.contains("active")) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");
        } else {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }

    });

}


// 2. CLOSE MENU AFTER CLICKING A LINK

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navbar.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        if (icon) {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }

    });

});


// 3. CLOSE MENU WHEN CLICKING OUTSIDE

document.addEventListener("click", function (event) {

    if (
        navbar &&
        menuBtn &&
        !navbar.contains(event.target) &&
        !menuBtn.contains(event.target)
    ) {

        navbar.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        if (icon) {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }

    }

});


// 4. AUTOMATIC FOOTER YEAR

const footerYear = document.querySelector(".footer-year");

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}


// 5. SMOOTH SCROLL NAVIGATION

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });

});


// 6. WEBSITE LOADED

document.addEventListener("DOMContentLoaded", function () {

    console.log(
        "WCCRM Ogbor Hill Youths website loaded successfully!"
    );

});

// APPOINTMENT FORM
const appointmentForm = document.getElementById("appointment-form");

if (appointmentForm) {
    appointmentForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = appointmentForm.querySelector('[name="name"]').value.trim();
        const email = appointmentForm.querySelector('[name="email"]').value.trim();
        const phone = appointmentForm.querySelector('[name="phone"]').value.trim();
        const appointmentType = appointmentForm.querySelector('[name="appointmentType"]').value;
        const date = appointmentForm.querySelector('[name="date"]').value;

        if (!name || !email || !phone || !appointmentType || !date) {
            alert("Please complete all required fields.");
            return;
        }

        alert(
            "Appointment request received!\n\n" +
            "Name: " + name + "\n" +
            "Appointment: " + appointmentType + "\n" +
            "Date: " + date + "\n\n" +
            "Thank you. Please contact the church to confirm your appointment."
        );

        appointmentForm.reset();
    });
}







/* GALLERY LIGHTBOX JAVASCRIPT */

const galleryImages = document.querySelectorAll(".gallery-item img");
const lightbox = document.getElementById("gallery-lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");
const closeLightbox = document.getElementById("lightbox-close");
const previousPhoto = document.getElementById("lightbox-prev");
const nextPhoto = document.getElementById("lightbox-next");

let currentPhoto = 0;

function showPhoto(index) {
    currentPhoto = (index + galleryImages.length) % galleryImages.length;

    const selectedImage = galleryImages[currentPhoto];

    lightboxImage.src = selectedImage.src;
    lightboxCaption.textContent =
        selectedImage.alt || "WCCRM Ogbor Hill Youths";
}

function openLightbox(index) {
    if (!galleryImages.length) return;

    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
    showPhoto(index);
}

function closeGallery() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
}

galleryImages.forEach((img, index) => {
    img.style.cursor = "pointer";

    img.addEventListener("click", () => {
        openLightbox(index);
    });
});

if (closeLightbox) {
    closeLightbox.addEventListener("click", closeGallery);
}

if (previousPhoto) {
    previousPhoto.addEventListener("click", () => {
        showPhoto(currentPhoto - 1);
    });
}

if (nextPhoto) {
    nextPhoto.addEventListener("click", () => {
        showPhoto(currentPhoto + 1);
    });
}

if (lightbox) {
    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            closeGallery();
        }
    });
}

document.addEventListener("keydown", (event) => {
    if (!lightbox || !lightbox.classList.contains("active")) return;

    if (event.key === "Escape") closeGallery();
    if (event.key === "ArrowRight") showPhoto(currentPhoto + 1);
    if (event.key === "ArrowLeft") showPhoto(currentPhoto - 1);
});
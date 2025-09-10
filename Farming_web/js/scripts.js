// Function to toggle the language dropdown
function toggleLanguage() {
    const dropdown = document.getElementById('language-dropdown');
    dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
}

// Function to set the selected language
function setLanguage(lang) {
    changeLanguage(lang);
    toggleLanguage(); // Hide dropdown after selection
}

// Function to change language
function changeLanguage(lang) {
    translatePage(lang);
}

// Function to translate the page
function translatePage(lang) {
    document.querySelector('.navbar .active').textContent = translations[lang].home;
    document.querySelector('.navbar a[href="#features"]').textContent = translations[lang].features;
    document.querySelector('.navbar a[href="#how-it-works"]').textContent = translations[lang].howItWorks;
    document.querySelector('.navbar a[href="#about"]').textContent = translations[lang].about;
    document.querySelector('.hero-text h1').textContent = translations[lang].heroTitle;
    document.querySelector('.hero-text p').textContent = translations[lang].heroText;
    document.querySelector('.features h2').textContent = translations[lang].howItHelps;
    document.querySelector('.feature-detail:nth-of-type(1) h3').textContent = translations[lang].detectCropDiseases;
    document.querySelector('.feature-detail:nth-of-type(1) p').textContent = translations[lang].earlyDetectionText;
    document.querySelector('.feature-detail:nth-of-type(2) h3').textContent = translations[lang].manageWaterResources;
    document.querySelector('.feature-detail:nth-of-type(2) p').textContent = translations[lang].waterManagementText;
    document.querySelector('.how-it-works h2').textContent = translations[lang].howItWorks;
    document.querySelector('.step:nth-of-type(1) h3').textContent = translations[lang].step1;
    document.querySelector('.step:nth-of-type(1) p').textContent = translations[lang].step1Text;
    document.querySelector('.step:nth-of-type(2) h3').textContent = translations[lang].step2;
    document.querySelector('.step:nth-of-type(2) p').textContent = translations[lang].step2Text;
    document.querySelector('.step:nth-of-type(3) h3').textContent = translations[lang].step3;
    document.querySelector('.step:nth-of-type(3) p').textContent = translations[lang].step3Text;
    document.querySelector('.testimonials h2').textContent = translations[lang].userTestimonials;
    document.querySelector('.testimonial:nth-of-type(1) p').textContent = translations[lang].testimonial1;
    document.querySelector('.testimonial:nth-of-type(2) p').textContent = translations[lang].testimonial2;
    document.querySelector('#about h2').textContent = translations[lang].aboutUs;
    document.querySelector('#about p').textContent = translations[lang].aboutText;
    document.querySelector('footer p').innerHTML = translations[lang].footerText;
}

// Call changeLanguage on page load to set the default language
document.addEventListener('DOMContentLoaded', () => {
    changeLanguage('en'); // Set default language to English
});

// script.js

// Function to update the active link in the navbar
function updateActiveLink() {
    const sections = document.querySelectorAll("section"); // Get all sections
    const navLinks = document.querySelectorAll("nav ul li a"); // Get all navbar links

    sections.forEach((section) => {
        const sectionTop = section.offsetTop; // Get section top position
        const sectionHeight = section.clientHeight; // Get section height

        if (pageYOffset >= sectionTop - sectionHeight / 3) {
            navLinks.forEach((link) => {
                link.classList.remove("active"); // Remove active class from all links
            });
            const activeLink = document.querySelector(`nav ul li a[href="#${section.id}"]`);
            if (activeLink) {
                activeLink.classList.add("active"); // Add active class to the current section's link
            }
        }
    });
}

// Event listener for scroll
window.addEventListener("scroll", updateActiveLink);


let card1 = document.querySelector('#c1');
let card2 = document.querySelector('#c2');
let card3 = document.querySelector('#c3');
let login = document.querySelector('#login');
let login2 = document.querySelector('#login2');
card1.addEventListener('click', () => {
    location.href = "/crop-reccomandation/index.html"
});
card2.addEventListener('click', () => {
    location.href = "/crop-reccomandation/index.html"
});
card3.addEventListener('click', () => {
    location.href = "/wether-updates/index.html"
})
login.addEventListener('click', () => {
    location.href = "/template/login.html"
})
login2.addEventListener('click', () => {
    location.href = "/template/login.html"
})


window.addEventListener('load', function() {
    // Check if the navigation type is "reload"
    const navigationEntries = performance.getEntriesByType('navigation')[0];
    if (navigationEntries && navigationEntries.type === 'reload') {
        // Redirect to another page
        window.location.href = '/template/index.html';
    }
});


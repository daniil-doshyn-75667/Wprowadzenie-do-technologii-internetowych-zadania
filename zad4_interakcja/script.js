//zmiana stylu
const themeBtn = document.getElementById('theme-toggle');
const themeLink = document.getElementById('theme-link');

themeBtn.addEventListener('click', function() {
    if (themeLink.getAttribute('href') === 'red.css') {
        themeLink.setAttribute('href', 'green.css');
    } else {
        themeLink.setAttribute('href', 'red.css');
    }
});

//ukrycie kontaktów
const contactHeader = document.getElementById('contact-header');
const contactContent = document.getElementById('contact-content');
const arrow = document.getElementById('arrow');

contactHeader.addEventListener('click', function() {
    contactContent.classList.toggle('hidden');

    arrow.classList.toggle('rotated');
});
const navLinks = document.querySelectorAll('.navbar a');

navLinks.forEach(link => {
    link.addEventListener('click', function () {
        navLinks.forEach(item => {
            item.classList.remove('active');
        });

        this.classList.add('active');
    });
});

const exploreButton = document.querySelector('.btn');

if (exploreButton) {
    exploreButton.addEventListener('click', function () {
        document.querySelector('#projects').scrollIntoView({
            behavior: 'smooth'
        });
    });
}

const sections = document.querySelectorAll('section');

window.addEventListener('scroll', function () {
    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');

        if (link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('active');
        }
    });
});

console.log('Welcome to Kaviya Portfolio!');


function copyEmail(){
    navigator.clipboard.writeText("kaviyagovindraj6@gmail.com");
    document.getElementById("copy-msg").innerText = "Email copied! ✅";
}
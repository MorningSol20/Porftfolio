document.addEventListener('DOMContentLoaded', function () {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('nav ol');

    menuToggle.addEventListener('click', function() {
        navMenu.ClassList.toggle('active');
        menuToggle.querySelector('i').classList.toggle('fa-bars')
        menuToggle.querySelector('i').classList.toggle('fa-times')
    })

    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.ClassList.remove('active');
            menuToggle.querySelector('i').c
        })
    })
})
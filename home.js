const hamburger = document.querySelector('.hamburger');
const menuDropdown = document.querySelector('.menu-dropdown');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');  // toggle X animation
    
    menuDropdown.style.display = 
        menuDropdown.style.display === 'block' ? 'none' : 'block';
});

window.addEventListener('click', (e) => {
    if (!e.target.closest('.menu')) {
        menuDropdown.style.display = 'none';
        hamburger.classList.remove('active');  // back to 3 lines
    }
});
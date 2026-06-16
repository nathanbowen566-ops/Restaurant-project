import './hotel.css';
import { loadHome } from './home';
import { loadMenu } from './menu';
import { loadAbout } from './about';
import { loadContact } from './contact';

// A helper function to wipe the screen before loading a new tab
function clearContent() {
    const content = document.getElementById('content');
    content.innerHTML = '';
}

// 1. RUN THIS IMMEDIATELY so the home page shows up on first load
loadHome();

// 2. SETUP THE EVENT LISTENER for the button click
const homeButton = document.getElementById('home-btn');

if (homeButton) {
    homeButton.addEventListener('click', () => {
        clearContent(); // Wipe out whatever is currently inside #content
        loadHome();     // Build the home page elements again
        console.log("Home button clicked!"); // This helps us debug in the console
    });
} else {
    console.error("Could not find the element with ID 'home-btn'!");
}
document.getElementById('menu-btn').addEventListener('click', () => {
    clearContent();
    loadMenu();
});

document.getElementById('about-btn').addEventListener('click', () => {
    clearContent();
    loadAbout();
});
document.getElementById('contact-btn').addEventListener('click', () => {
    clearContent();
    loadContact();
});
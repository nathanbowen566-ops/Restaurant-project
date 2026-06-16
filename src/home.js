// src/home.js

export function loadHome() {
    const content = document.getElementById('content');
    console.log('Loading Home Page');
    const homeDiv = document.createElement('div');
    homeDiv.classList.add('home-container');
    
    homeDiv.innerHTML = `
        <h1>The Cozy Crumb</h1>
        <p class="tagline">Where every bite feels like home.</p>
        
        <div class="promo-box">
            <p>✨ <strong>Chef's Special:</strong> Try our freshly baked morning sourdough with local Kenyan honey!</p>
        </div>

        <div class="info-section">
            <h3>Our Story</h3>
            <p>Crafting moments out of flavor since 2026. Every dish we serve is prepared with local, organic ingredients and a dash of passion. Come taste the comfort!</p>
        </div>

        <div class="info-section">
            <h3>Operating Hours</h3>
            <p><strong>Monday - Saturday:</strong> 8:00 AM - 9:00 PM</p>
            <p><strong>Sunday:</strong> Closed (Resting the sourdough starter)</p>
        </div>
    `;
    
    content.appendChild(homeDiv);
}
export function loadAbout() {
    const content = document.getElementById('content');
    
    const aboutDiv = document.createElement('div');
    aboutDiv.classList.add('about-container');
    
    const title = document.createElement('h2');
    title.textContent = 'Our Story';
    
    const story = document.createElement('p');
    story.textContent = 'At The Cozy Crumb, we believe in the magic of comfort food. Our journey began in 2026 with a simple mission: to create a space where people can enjoy delicious meals that remind them of home. We source our ingredients locally, supporting Kenyan farmers and artisans, and we pour our hearts into every dish we serve. Whether you’re here for a quick bite or a leisurely meal, we want you to feel the warmth and love that goes into our cooking.';
    aboutDiv.appendChild(title);
    aboutDiv.appendChild(story);
    content.appendChild(aboutDiv);
}
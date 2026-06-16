export function loadContact() {
    const content = document.getElementById('content');
    const contactDiv = document.createElement('div');
    contactDiv.classList.add('contact-container');

    const title = document.createElement('h2');
    title.textContent = 'Get in Touch';

    const details = document.createElement('p');
    details.innerHTML = `☎️ <strong>Phone:</strong> +254 700 000 000<br>
    📧 <strong>Email:</strong>hello@cozycrumb.com<br>
    📍 <strong>Address:</strong> 123 Main Street, Nairobi, Kenya`;
    contactDiv.appendChild(title);
    contactDiv.appendChild(details);
    content.appendChild(contactDiv);
}
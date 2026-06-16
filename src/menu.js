export function loadMenu() {
    const content = document.getElementById('content');
    
    // 1. Clear previous content so pages don't stack on top of each other
    content.innerHTML = ''; 

    const menuDiv = document.createElement('div');
    menuDiv.classList.add('menu-container');

    const mainTitle = document.createElement('h2');
    mainTitle.textContent = 'Our Menu';

    const menuDescription = 'Discover our delicious offerings, crafted with love and the freshest local ingredients. From hearty meals to sweet treats, there’s something for everyone at The Cozy Crumb.'; 
    const descElement = document.createElement('p');
    descElement.textContent = menuDescription;
    menuDiv.appendChild(descElement);

    // 2. The menuItem helper function (properly self-contained)
    const createMenuItem = (name, description, price) => {
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('menu-item');
        
        const itemTitle = document.createElement('h3'); // Changed to h3 so it doesn't clash with main h2
        itemTitle.textContent = name;
        
        const itemDesc = document.createElement('p');
        itemDesc.textContent = description;
        
        const cost = document.createElement('p');
        cost.classList.add('price');
        cost.textContent = `KSh ${price.toFixed(2)}`;
        
        itemDiv.appendChild(itemTitle);
        itemDiv.appendChild(itemDesc);
        itemDiv.appendChild(cost);
        
        return itemDiv;
    };

    // 3. Create the list of items using the helper function
    const items = [
        createMenuItem('Chicken Burger', 'A delicious chicken burger with lettuce and tomato', 1500),
        createMenuItem('Caesar Salad', 'Fresh romaine lettuce with Caesar dressing', 1200),
        createMenuItem('Iced Coffee', 'Chilled coffee with milk and ice', 800)
    ];

    // 4. Append items to the menu container
    items.forEach(item => menuDiv.appendChild(item));

    // 5. Append everything to the main content div
    content.appendChild(mainTitle);
    content.appendChild(menuDiv);
}
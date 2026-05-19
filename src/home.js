function loadHome() {
    const content = document.getElementById('content');
    
    const heading = document.createElement('h1');
    heading.textContent = 'Diego Luciano Restaurant';

    const paragraph = document.createElement('p');
    paragraph.textContent = 'The best tacos and burguers of Leon Guanajuato';

    content.appendChild(heading);
    content.appendChild(paragraph);
    
}

export default loadHome;
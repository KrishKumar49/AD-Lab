btn = document.getElementById('btn');
div = document.getElementById('container');

paragraphs = {
    'para1': 'The quick brown fox jumps over the lazy dog.',
    'para2': 'JavaScript is a versatile programming language used for web development.',
    'para3': 'Event handling in JavaScript allows for interactive web applications.'
}

btn.addEventListener('click', function() {
    idx = Math.floor(Math.random() * 3)
    const newPara = document.createElement('p');
    newPara.textContent = paragraphs['para' + (idx + 1)];
    container.appendChild(newPara);
})
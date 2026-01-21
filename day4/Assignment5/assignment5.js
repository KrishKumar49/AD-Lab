para = document.getElementById('para');
btn = document.getElementById('btn');
input = document.getElementById('input');
const originalText = para.textContent;

btn.addEventListener('click', function() {
    const searchText = input.value;
    if (searchText.length === 0) return;
    
    const parts = originalText.split(searchText);
    const newHTML = parts.join(`<span style="text-decoration: underline;">${searchText}</span>`);
    
    para.innerHTML = newHTML;
});


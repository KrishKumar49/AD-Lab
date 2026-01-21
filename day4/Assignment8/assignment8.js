input = document.getElementById('input');
btn = document.getElementById('btn');
ul = document.getElementById('list');

btn.addEventListener('click', function() {
    if (input.value.trim() === '') return;
    
    const li = document.createElement('li');
    li.textContent = input.value;
    
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.style.marginLeft = '10px';
    deleteBtn.addEventListener('click', function() {
        li.remove();
    });

    const completeBtn = document.createElement('button');
    completeBtn.textContent = 'Complete';

    completeBtn.addEventListener('click', function() {
        li.style.color = 'green';
        completeBtn.style.display = 'none';
    });
    
    li.appendChild(deleteBtn);
    li.appendChild(completeBtn);
    ul.appendChild(li);
    input.value = '';
})

inp = document.getElementById('input');
olist = document.getElementById('olist');

function addToList() {
    const li = document.createElement('li');
    li.textContent = inp.value;
    olist.appendChild(li);
    inp.value = '';
}

btn = document.getElementById('btn');
btn.addEventListener('click', addToList);


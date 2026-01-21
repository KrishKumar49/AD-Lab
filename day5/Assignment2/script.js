// Problem Statement: Write a script to dynamically change the content of an HTML table based on user input.

const nameInput = document.getElementById('name');
const ageInput = document.getElementById('age');
const cityInput = document.getElementById('city');
const addBtn = document.getElementById('addBtn');
const tableBody = document.getElementById('tableBody');

addBtn.addEventListener('click', function() {
    const name = nameInput.value.trim();
    const age = ageInput.value.trim();
    const city = cityInput.value.trim();
    
    if (name === '' || age === '' || city === '') {
        alert('Please fill in all fields!');
        return;
    }
    
    const row = document.createElement('tr');

    row.innerHTML = `
        <td>${name}</td>
        <td>${age}</td>
        <td>${city}</td>
        <td>
            <button onclick="editRow(this)">Edit</button>
            <button onclick="deleteRow(this)">Delete</button>
        </td>
    `;
    
    tableBody.appendChild(row);
    
    // Clear inputs
    nameInput.value = '';
    ageInput.value = '';
    cityInput.value = '';
});

function deleteRow(btn) {
    const row = btn.parentElement.parentElement;
    row.remove();
}

function editRow(btn) {
    const row = btn.parentElement.parentElement;
    const cells = row.getElementsByTagName('td');
    
    nameInput.value = cells[0].textContent;
    ageInput.value = cells[1].textContent;
    cityInput.value = cells[2].textContent;
    
    row.remove();
}
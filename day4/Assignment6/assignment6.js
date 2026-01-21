row = prompt("Enter the number of rows:");
col = prompt("Enter the number of columns:");

document.getElementById('table').appendChild(createTable(row, col));

function createTable(rows, cols) {
    const table = document.createElement('table');
    table.border = '1';
    for (let i = 0; i < rows; i++) {
        const tr = document.createElement('tr');
        for (let j = 0; j < cols; j++) {
            const td = document.createElement('td');
            td.textContent = `${i},${j}`;
            tr.appendChild(td);
        }
        table.appendChild(tr);
    }
    return table;
}

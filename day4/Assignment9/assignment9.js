const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const error = document.getElementById('error');
const btn = document.getElementById('btn');

btn.addEventListener('click', function() {
    const name_val = nameInput.value;
    const email_val = emailInput.value;
    
    if (name_val.trim() === '' || email_val.trim() === '') {
        error.textContent = 'Please fill in both fields!';
        return;
    }
    
    error.textContent = '';
    output.textContent = `Name: ${name_val}, Email: ${email_val}`;
});





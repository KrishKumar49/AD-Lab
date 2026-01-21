n = prompt('Enter a number: ');

function factorial(n) {
    if (n == 0 || n == 1) {
        return 1;
    }
    else {
        return n * factorial(n-1);
    }
}

alert('Factorial of ' + n + ' is ' + factorial(n));
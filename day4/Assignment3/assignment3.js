para = document.getElementsByClassName('para')[0];
style = document.getElementById('style');

style.addEventListener('change', function() {
    para.style.color = style.value;
});
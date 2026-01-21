const image = document.getElementById('image');
const previewDiv = document.getElementById('preview');

image.addEventListener('change', function() {
    const file = this.files[0];
    
    if (file) {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            previewDiv.innerHTML = `<img src="${e.target.result}" alt="Preview" style="max-width: 300px; margin-top: 10px;">`;
        };
            
        reader.readAsDataURL(file);
    }
});
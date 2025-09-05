document.addEventListener('DOMContentLoaded', function() {
    const fileInput = document.getElementById('file-input');
    const uploadBtn = document.getElementById('upload-btn');
    const dropZone = document.getElementById('drop-zone');
    const previewContainer = document.getElementById('preview-container');
    const imagePreview = document.getElementById('image-preview');
    const downloadBtn = document.getElementById('download-btn');
    
    // Handle click on upload button
    uploadBtn.addEventListener('click', function() {
        fileInput.click();
    });
    
    // Handle file selection
    fileInput.addEventListener('change', function(e) {
        if (e.target.files.length) {
            handleImageUpload(e.target.files[0]);
        }
    });
    
    // Handle drag and drop
    dropZone.addEventListener('dragover', function(e) {
        e.preventDefault();
        dropZone.classList.add('drag-over');
    });
    
    dropZone.addEventListener('dragleave', function() {
        dropZone.classList.remove('drag-over');
    });
    
    dropZone.addEventListener('drop', function(e) {
        e.preventDefault();
        dropZone.classList.remove('drag-over');
        
        if (e.dataTransfer.files.length) {
            handleImageUpload(e.dataTransfer.files[0]);
        }
    });
    
    // Handle download
    downloadBtn.addEventListener('click', function() {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const image = imagePreview;
        
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        
        // Draw the original image
        ctx.drawImage(image, 0, 0);
        
        // Add the overlay with 70% opacity
        ctx.fillStyle = '#BA8DFE';
        ctx.globalAlpha = 0.7;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Create download link
        const link = document.createElement('a');
        link.download = 'image-with-overlay.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    });
    
    // Process the uploaded image
    function handleImageUpload(file) {
        if (!file.type.match('image.*')) {
            alert('Please upload an image file.');
            return;
        }
        
        const reader = new FileReader();
        
        reader.onload = function(e) {
            imagePreview.src = e.target.result;
            previewContainer.style.display = 'flex';
            
            // Scroll to preview
            previewContainer.scrollIntoView({ behavior: 'smooth' });
        };
        
        reader.readAsDataURL(file);
    }
});
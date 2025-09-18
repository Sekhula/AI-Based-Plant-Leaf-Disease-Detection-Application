// history.js - JavaScript for the history page

document.addEventListener("DOMContentLoaded", function() {
    console.log("History page loaded");
    
    // You can add any history-specific JavaScript here
    // For example, handling image previews or filtering
    
    // Add click event to history images for larger preview
    const historyImages = document.querySelectorAll('.history-image');
    historyImages.forEach(img => {
        img.addEventListener('click', function() {
            // Create modal for larger image preview
            const modal = document.createElement('div');
            modal.style.position = 'fixed';
            modal.style.top = '0';
            modal.style.left = '0';
            modal.style.width = '100%';
            modal.style.height = '100%';
            modal.style.backgroundColor = 'rgba(0,0,0,0.8)';
            modal.style.display = 'flex';
            modal.style.justifyContent = 'center';
            modal.style.alignItems = 'center';
            modal.style.zIndex = '10000';
            modal.style.cursor = 'pointer';
            
            const largeImg = document.createElement('img');
            largeImg.src = this.src;
            largeImg.style.maxWidth = '90%';
            largeImg.style.maxHeight = '90%';
            largeImg.style.objectFit = 'contain';
            
            modal.appendChild(largeImg);
            document.body.appendChild(modal);
            
            // Close modal on click
            modal.addEventListener('click', function() {
                document.body.removeChild(modal);
            });
        });
    });
    
    // Add search/filter functionality if needed
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search history...';
    searchInput.style.marginBottom = '20px';
    searchInput.style.padding = '10px';
    searchInput.style.width = '100%';
    searchInput.style.boxSizing = 'border-box';
    
    const historyTable = document.querySelector('.history-table');
    if (historyTable) {
        historyTable.parentNode.insertBefore(searchInput, historyTable);
        
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const rows = historyTable.querySelectorAll('tbody tr');
            
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    }
});
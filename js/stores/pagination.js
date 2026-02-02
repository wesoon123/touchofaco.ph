// Pagination state management
document.addEventListener('alpine:init', () => {
    Alpine.store('pagination', {
        currentPage: 1,
        itemsPerPage: 4,
        
        get totalPages() {
            return Math.ceil(Alpine.store('products').all.length / this.itemsPerPage);
        },
        
        next() {
            if (this.currentPage < this.totalPages) {
                this.currentPage++;
            }
        },
        
        prev() {
            if (this.currentPage > 1) {
                this.currentPage--;
            }
        },
        
        goToPage(page) {
            if (page >= 1 && page <= this.totalPages) {
                this.currentPage = page;
            }
        }
    });
});

// Pagination component data
function pagination() {
    return {
        get currentPage() {
            return Alpine.store('pagination').currentPage;
        },
        set currentPage(value) {
            Alpine.store('pagination').currentPage = value;
        },
        get totalPages() {
            return Alpine.store('pagination').totalPages;
        },
        next() {
            Alpine.store('pagination').next();
        },
        prev() {
            Alpine.store('pagination').prev();
        }
    }
}
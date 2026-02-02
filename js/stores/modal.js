// Modal state management
document.addEventListener('alpine:init', () => {
    Alpine.store('modal', {
        isOpen: false,
        selectedProduct: null,
        
        open(product) {
            this.selectedProduct = product;
            this.isOpen = true;
            document.body.style.overflow = 'hidden';
        },
        
        close() {
            this.isOpen = false;
            this.selectedProduct = null;
            document.body.style.overflow = '';
        }
    });
});

// Modal component data
function modal() {
    return {
        get isOpen() {
            return Alpine.store('modal').isOpen;
        },
        get selectedProduct() {
            return Alpine.store('modal').selectedProduct;
        },
        close() {
            Alpine.store('modal').close();
        }
    }
}
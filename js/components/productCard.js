// Product Card Component
function productCard() {
    return {
        init() {
            console.log('Product card initialized');
        },
        
        openModal(product) {
            Alpine.store('modal').open(product);
        }
    }
}
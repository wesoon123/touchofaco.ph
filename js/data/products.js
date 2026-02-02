// Product data store
document.addEventListener('alpine:init', () => {
    Alpine.store('products', {
        all: [
            {
                id: 1,
                name: 'Vanilla Dream',
                scent: 'Sweet Vanilla & Cream',
                price: 24.99,
                description: 'A warm and comforting blend of rich vanilla bean and sweet cream. Perfect for creating a cozy atmosphere in any room.',
                image: 'https://images.unsplash.com/photo-1578632292335-df3abbb0d586?w=400&h=400&fit=crop',
                color: '#f4e4c1'
            },
            {
                id: 2,
                name: 'Ocean Breeze',
                scent: 'Sea Salt & Marine Notes',
                price: 26.99,
                description: 'Fresh ocean waves with hints of sea salt and marine notes. brings the calming essence of the seaside to your home.',
                image: 'https://images.unsplash.com/photo-1584982751601-974b6a4a575f?w=400&h=400&fit=crop',
                color: '#4facfe'
            },
            {
                id: 3,
                name: 'Lavender Fields',
                scent: 'French Lavender & Herbs',
                price: 28.99,
                description: 'Aromatic French lavender blended with subtle herbal notes. Ideal for relaxation and peaceful moments.',
                image: 'https://images.unsplash.com/photo-1584982751601-974b6a4a575f?w=400&h=400&fit=crop',
                color: '#9b59b6'
            },
            {
                id: 4,
                name: 'Cinnamon Spice',
                scent: 'Warm Cinnamon & Clove',
                price: 22.99,
                description: 'Cozy blend of cinnamon, clove, and nutmeg. Perfect for autumn evenings and holiday gatherings.',
                image: 'https://images.unsplash.com/photo-1578632292335-df3abbb0d586?w=400&h=400&fit=crop',
                color: '#e74c3c'
            },
            {
                id: 5,
                name: 'Sandalwood Serenity',
                scent: 'Sandalwood & Amber',
                price: 32.99,
                description: 'Earthy sandalwood combined with warm amber. Creates a meditative and grounding atmosphere.',
                image: 'https://images.unsplash.com/photo-1584982751601-974b6a4a575f?w=400&h=400&fit=crop',
                color: '#8b6f47'
            },
            {
                id: 6,
                name: 'Citrus Burst',
                scent: 'Lemon & Orange Zest',
                price: 21.99,
                description: 'Energizing blend of lemon, orange, and grapefruit. Uplifts your mood and brightens any space.',
                image: 'https://images.unsplash.com/photo-1584982751601-974b6a4a575f?w=400&h=400&fit=crop',
                color: '#f39c12'
            },
            {
                id: 7,
                name: 'Rose Garden',
                scent: 'Fresh Rose & Peony',
                price: 29.99,
                description: 'Romantic bouquet of fresh roses and peonies. A timeless and elegant fragrance for any occasion.',
                image: 'https://images.unsplash.com/photo-1584982751601-974b6a4a575f?w=400&h=400&fit=crop',
                color: '#ff69b4'
            },
            {
                id: 8,
                name: 'Eucalyptus Mint',
                scent: 'Eucalyptus & Peppermint',
                price: 25.99,
                description: 'Refreshing eucalyptus paired with cool peppermint. Perfect for clearing the mind and promoting focus.',
                image: 'https://images.unsplash.com/photo-1584982751601-974b6a4a575f?w=400&h=400&fit=crop',
                color: '#27ae60'
            }
        ]
    });
});
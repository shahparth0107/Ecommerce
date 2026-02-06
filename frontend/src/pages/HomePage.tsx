import React, { useEffect, useState } from 'react';
import api from '../services/api';

interface Product {
    id: string;
    name: string;
    price: number;
    stock: number;
}

export const HomePage: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                // Assuming we have a public GET /products endpoint
                // Wait, GET /products is currently public? 
                // Creating a product is protected.
                // Viewing products might be protected?
                // Let's check backend.
                // Assuming we need to implement public listing or use authenticated user.
                const res = await api.get('/products');
                setProducts(res.data);
            } catch (error) {
                console.error('Failed to fetch products');
            }
        };
        fetchProducts();
    }, []);

    const addToCart = async (productId: string) => {
        try {
            await api.post('/cart/add', { productId, quantity: 1 });
            alert('Added to cart!');
        } catch (error) {
            console.error('Failed to add to cart', error);
            alert('Failed to add to cart');
        }
    };

    return (
        <div className="container" style={{ marginTop: '2rem' }}>
            <h1 style={{ marginBottom: '2rem' }}>Featured Products</h1>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '2rem'
            }}>
                {products.length === 0 ? (
                    <p>No products found or loading...</p>
                ) : (
                    products.map(product => (
                        <div key={product.id} className="card">
                            <div style={{ height: '150px', background: '#334155', borderRadius: '0.5rem', marginBottom: '1rem' }}></div>
                            <h3>{product.name}</h3>
                            <p style={{ color: 'var(--accent)', fontSize: '1.25rem', fontWeight: 'bold' }}>${product.price}</p>
                            <p style={{ color: 'var(--text-secondary)' }}>Stock: {product.stock}</p>
                            <button
                                onClick={() => addToCart(product.id)}
                                className="btn btn-primary"
                                style={{ width: '100%', marginTop: '1rem' }}
                            >
                                Add to Cart
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

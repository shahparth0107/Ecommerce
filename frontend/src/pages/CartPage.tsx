import React, { useEffect, useState } from 'react';
import { Trash2, CreditCard } from 'lucide-react';
import api from '../services/api';
import { Link, useNavigate } from 'react-router-dom';

interface CartItem {
    productId: string;
    quantity: number;
}

interface CartItem {
    productId: string;
    quantity: number;
}

interface Product {
    id: string;
    name: string;
    price: number;
}

export const CartPage: React.FC = () => {
    const [cartItems, setCartItems] = useState<(CartItem & { product?: Product })[]>([]);
    const [loading, setLoading] = useState(true);
    const [total, setTotal] = useState(0);
    const navigate = useNavigate();

    const fetchCart = async () => {
        try {
            const { data } = await api.get('/cart');
            // Backend returns { items: [...] }
            // We need to fetch product details for each item 
            // OR ideally backend should inflate the cart.
            // Since backend follows clean architecture and returns simple Cart entity, 
            // which probably only has productId, we might need to fetch products.

            // Optimization: Backend *should* probably return populated cart for UI.
            // But let's fetch products individually or list all products and lookups.
            // For MVP, I'll fetch all products to lookup names/prices (inefficient but works).
            const productsRes = await api.get('/products');
            const products = productsRes.data as Product[];
            const productMap = new Map(products.map(p => [p.id, p]));

            const enrichedItems = data.items.map((item: CartItem) => ({
                ...item,
                product: productMap.get(item.productId)
            }));

            setCartItems(enrichedItems);

            const calcTotal = enrichedItems.reduce((sum: number, item: any) =>
                sum + (item.product?.price || 0) * item.quantity, 0);
            setTotal(calcTotal);

        } catch (error) {
            console.error('Failed to fetch cart', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const handleRemove = async (productId: string) => {
        try {
            await api.post('/cart/remove', { productId });
            fetchCart();
        } catch (error) {
            console.error('Failed to remove item');
        }
    };

    const handleCheckout = async () => {
        try {
            await api.post('/orders');
            alert('Order Placed Successfully! Payment Processed.');
            navigate('/orders'); // Redirect to orders page (need to create)
        } catch (error) {
            alert('Checkout Failed');
        }
    };

    if (loading) return <div className="container" style={{ marginTop: '2rem' }}>Loading...</div>;

    return (
        <div className="container" style={{ marginTop: '2rem' }}>
            <h1>Shopping Cart</h1>
            {cartItems.length === 0 ? (
                <p>Your cart is empty. <Link to="/" style={{ color: 'var(--accent)' }}>Go Shopping</Link></p>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', marginTop: '1rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {cartItems.map(item => (
                            <div key={item.productId} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <h3>{item.product?.name || 'Unknown Product'}</h3>
                                    <p style={{ color: 'var(--text-secondary)' }}>Quantity: {item.quantity}</p>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                    <p style={{ fontWeight: 'bold' }}>${(item.product?.price || 0) * item.quantity}</p>
                                    <button onClick={() => handleRemove(item.productId)} className="btn" style={{ color: 'var(--danger)', padding: '0.5rem' }}>
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="card" style={{ height: 'fit-content' }}>
                        <h2>Summary</h2>
                        <div style={{ display: 'flex', justifyContent: 'space-between', margin: '1rem 0', fontSize: '1.2rem' }}>
                            <span>Total</span>
                            <span style={{ fontWeight: 'bold' }}>${total}</span>
                        </div>
                        <button onClick={handleCheckout} className="btn btn-primary" style={{ width: '100%', display: 'flex', gap: '0.5rem' }}>
                            <CreditCard size={20} />
                            Checkout
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

interface User {
    id: string;
    email: string;
    role: string;
}

interface Order {
    id: string;
    total: number;
    status: string;
    userId: string;
}

export const AdminDashboard: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);
    const [products, setProducts] = useState<any[]>([]); // Product interface needed
    const { user } = useAuth();
    const navigate = useNavigate();

    // Forms state
    const [newProduct, setNewProduct] = useState({ name: '', price: '', stock: '' });
    const [editingId, setEditingId] = useState<string | null>(null);
    const [newAdmin, setNewAdmin] = useState({ name: '', email: '', password: '', contact: '' });
    const [activeTab, setActiveTab] = useState<'users' | 'orders' | 'products' | 'settings'>('users');

    useEffect(() => {
        if (user?.role === 'customer') {
            navigate('/');
            return;
        }
        fetchData();
    }, [user, navigate]);

    const fetchData = async () => {
        try {
            const [usersRes, ordersRes, productsRes] = await Promise.all([
                api.get('/admin/users'),
                api.get('/admin/orders'),
                api.get('/products')
            ]);
            setUsers(usersRes.data);
            setOrders(ordersRes.data);
            setProducts(productsRes.data);
        } catch (error) {
            console.error('Failed to fetch admin data');
        }
    };

    const handleCreateOrUpdateProduct = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const payload: any = {
                ...newProduct,
                price: parseFloat(newProduct.price),
                stock: parseInt(newProduct.stock)
            };
            if (editingId) payload.id = editingId;

            await api.post('/products', payload);
            alert(editingId ? 'Product Updated' : 'Product Created');
            setNewProduct({ name: '', price: '', stock: '' });
            setEditingId(null);
            fetchData();
        } catch (error: any) {
            alert(`Failed: ${error.response?.data?.error || 'Unknown Error'}`);
        }
    };

    const handleEditClick = (p: any) => {
        setNewProduct({ name: p.name, price: String(p.price), stock: String(p.stock) });
        setEditingId(p.id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCancelEdit = () => {
        setNewProduct({ name: '', price: '', stock: '' });
        setEditingId(null);
    };

    const handleDeleteProduct = async (id: string) => {
        if (!confirm('Are you sure?')) return;
        try {
            await api.delete(`/products/${id}`);
            fetchData();
        } catch (error) {
            alert('Failed to delete product');
        }
    };

    const handleCreateAdmin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/admin/create', { ...newAdmin, role: 'admin' });
            alert('Admin Created Successfully');
            setNewAdmin({ name: '', email: '', password: '', contact: '' });
            fetchData();
        } catch (error) {
            alert('Failed to create admin');
        }
    };

    return (
        <div className="container" style={{ marginTop: '2rem' }}>
            <h1>Admin Dashboard</h1>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid #334155', paddingBottom: '1rem' }}>
                <button onClick={() => setActiveTab('users')} className={`btn ${activeTab === 'users' ? 'btn-primary' : ''}`} style={{ color: activeTab !== 'users' ? 'white' : '' }}>Users</button>
                <button onClick={() => setActiveTab('orders')} className={`btn ${activeTab === 'orders' ? 'btn-primary' : ''}`} style={{ color: activeTab !== 'orders' ? 'white' : '' }}>Orders</button>
                <button onClick={() => setActiveTab('products')} className={`btn ${activeTab === 'products' ? 'btn-primary' : ''}`} style={{ color: activeTab !== 'products' ? 'white' : '' }}>Products</button>
                {user?.role === 'super-admin' && (
                    <button onClick={() => setActiveTab('settings')} className={`btn ${activeTab === 'settings' ? 'btn-primary' : ''}`} style={{ color: activeTab !== 'settings' ? 'white' : '' }}>Super Admin</button>
                )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>

                {activeTab === 'users' && (
                    <div className="card">
                        <h2 style={{ marginBottom: '1rem' }}>Users ({users.length})</h2>
                        <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
                            {users.map(u => (
                                <div key={u.id} style={{ padding: '1rem', borderBottom: '1px solid #334155', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <p style={{ fontWeight: 'bold' }}>{u.email}</p>
                                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>ID: {u.id}</p>
                                    </div>
                                    <span style={{
                                        fontSize: '0.8rem',
                                        padding: '0.2rem 0.5rem',
                                        borderRadius: '1rem',
                                        background: u.role === 'admin' ? 'var(--accent)' : u.role === 'super-admin' ? 'var(--primary)' : '#334155',
                                        color: u.role === 'customer' ? 'white' : '#0f172a'
                                    }}>
                                        {u.role}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'orders' && (
                    <div className="card">
                        <h2 style={{ marginBottom: '1rem' }}>Global Orders ({orders.length})</h2>
                        <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
                            {orders.map(o => (
                                <div key={o.id} style={{ padding: '1rem', borderBottom: '1px solid #334155', display: 'flex', justifyContent: 'space-between' }}>
                                    <div>
                                        <p style={{ fontWeight: 'bold' }}>Order #{o.id.substring(0, 8)}</p>
                                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>User: {o.userId}</p>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <p style={{ fontWeight: 'bold' }}>${o.total}</p>
                                        <span style={{
                                            color: o.status === 'PAID' ? 'var(--success)' : 'var(--accent)'
                                        }}>
                                            {o.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'products' && (
                    <div className="card">
                        <h2 style={{ marginBottom: '1rem' }}>Product Management</h2>

                        <div style={{ marginBottom: '2rem', padding: '1rem', background: '#0f172a', borderRadius: '0.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                <h3>{editingId ? 'Edit Product' : 'Add New Product'}</h3>
                                {editingId && (
                                    <button onClick={handleCancelEdit} className="btn" style={{ fontSize: '0.8rem', padding: '0.3rem 0.8rem', background: '#334155', color: 'white' }}>
                                        Cancel Edit
                                    </button>
                                )}
                            </div>
                            <form onSubmit={handleCreateOrUpdateProduct} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                                <input
                                    placeholder="Name"
                                    className="input"
                                    value={newProduct.name}
                                    onChange={e => setNewProduct({ ...newProduct, name: e.target.value })}
                                    required
                                    disabled={!!editingId}
                                    title={editingId ? "Name cannot be changed" : ""}
                                    style={{ opacity: editingId ? 0.7 : 1, cursor: editingId ? 'not-allowed' : 'text' }}
                                />
                                <input type="number" placeholder="Price" className="input" value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: e.target.value })} required />
                                <input type="number" placeholder="Stock" className="input" value={newProduct.stock} onChange={e => setNewProduct({ ...newProduct, stock: e.target.value })} required />
                                <button type="submit" className="btn btn-primary">{editingId ? 'Update Product' : 'Create Product'}</button>
                            </form>
                        </div>

                        <h3>Product List</h3>
                        <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                            {products.map(p => (
                                <div key={p.id} style={{ padding: '1rem', borderBottom: '1px solid #334155', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <p style={{ fontWeight: 'bold' }}>{p.name}</p>
                                        <p style={{ color: 'var(--text-secondary)' }}>${p.price} | Stock: {p.stock}</p>
                                    </div>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button onClick={() => handleEditClick(p)} className="btn" style={{ background: 'var(--accent)', color: '#0f172a', padding: '0.5rem' }}>Edit</button>
                                        <button onClick={() => handleDeleteProduct(p.id)} className="btn" style={{ background: 'var(--danger)', color: 'white', padding: '0.5rem' }}>Delete</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'settings' && user?.role === 'super-admin' && (
                    <div className="card">
                        <h2 style={{ marginBottom: '1rem' }}>Super Admin Settings</h2>
                        <div style={{ padding: '1rem', background: '#0f172a', borderRadius: '0.5rem' }}>
                            <h3>Create New Admin</h3>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Create a new helper admin account.</p>
                            <form onSubmit={handleCreateAdmin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <input placeholder="Full Name" className="input" value={newAdmin.name} onChange={e => setNewAdmin({ ...newAdmin, name: e.target.value })} required />
                                <input type="email" placeholder="Email" className="input" value={newAdmin.email} onChange={e => setNewAdmin({ ...newAdmin, email: e.target.value })} required />
                                <input type="password" placeholder="Password" className="input" value={newAdmin.password} onChange={e => setNewAdmin({ ...newAdmin, password: e.target.value })} required />
                                <input placeholder="Contact" className="input" value={newAdmin.contact} onChange={e => setNewAdmin({ ...newAdmin, contact: e.target.value })} required />
                                <button type="submit" className="btn btn-primary" style={{ width: 'fit-content' }}>Create Admin Account</button>
                            </form>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

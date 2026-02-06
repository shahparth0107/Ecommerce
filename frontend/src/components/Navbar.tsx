import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, LogOut, User as UserIcon, Package } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Navbar: React.FC = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav style={{
            background: 'var(--bg-card)',
            borderBottom: '1px solid #334155',
            padding: '1rem 0'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    color: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                }}>
                    <Package />
                    Store
                </Link>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    {user ? (
                        <>
                            <Link to="/cart" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <ShoppingCart size={20} />
                                <span>Cart</span>
                            </Link>

                            {user.role !== 'customer' && (
                                <Link to="/admin" style={{ color: 'var(--accent)' }}>Dashboard</Link>
                            )}

                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                                <UserIcon size={18} />
                                <span>{user.name}</span>
                            </div>

                            <button onClick={handleLogout} className="btn" style={{
                                padding: '0.5rem',
                                color: 'var(--danger)',
                                background: 'transparent'
                            }}>
                                <LogOut size={20} />
                            </button>
                        </>
                    ) : (
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <Link to="/login" className="btn" style={{ color: 'white' }}>Login</Link>
                            <Link to="/register" className="btn btn-primary">Get Started</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import './Header.css';

const Header = () => {
    const navigate = useNavigate();
    const user = authService.getCurrentUser();
    const isAuthenticated = authService.isAuthenticated();
    const isVerifiedAuthor = authService.isVerifiedAuthor();

    const handleLogout = async () => {
        await authService.logout();
        navigate('/login');
    };

    return (
        <header className="header">
            <div className="container">
                <div className="header-content">
                    <Link to="/" className="logo">
                        <span>📰</span>
                        <span>News Portal</span>
                    </Link>

                    <nav className="nav">
                        <Link to="/" className="nav-link">
                            Home
                        </Link>

                        {isVerifiedAuthor && (
                            <Link to="/create-news" className="nav-link">
                                <span>✍️</span>
                                <span>Create News</span>
                            </Link>
                        )}
                    </nav>

                    <div className="user-actions">
                        {isAuthenticated ? (
                            <div className="user-menu">
                                <div className="user-info">
                                    <div className="user-avatar">
                                        {user?.name?.charAt(0) || '👤'}
                                    </div>
                                    <div className="user-details">
                                        <span className="user-name">{user?.name || user?.email}</span>
                                        <div className="user-badges">
                                            {user?.is_admin && (
                                                <span className="badge badge-admin">Admin</span>
                                            )}
                                            {user?.is_verified && !user?.is_admin && (
                                                <span className="badge badge-author">Author</span>
                                            )}
                                            {!user?.is_admin && !user?.is_verified && (
                                                <span className="badge badge-user">User</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <button onClick={handleLogout} className="btn btn-secondary logout-btn">
                                    <span>🚪</span>
                                    <span>Logout</span>
                                </button>
                            </div>
                        ) : (
                            <Link to="/login" className="btn btn-primary">
                                <span>🔑</span>
                                <span>Login</span>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
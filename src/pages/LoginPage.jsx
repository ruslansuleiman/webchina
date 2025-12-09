import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import './LoginPage.css';

const LoginPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await authService.login(formData.email, formData.password);
            navigate('/');
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                'Login failed. Please check your credentials and try again.'
            );
            console.error('Login error:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <div className="login-card card">
                    <div className="login-header">
                        <h2>Welcome Back</h2>
                        <p>Sign in to your News Portal account</p>
                    </div>

                    {error && (
                        <div className="alert alert-error">
                            <span>⚠️</span>
                            <span>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="login-form">
                        <div className="form-group">
                            <label htmlFor="email" className="form-label">
                                Email Address
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                required
                                disabled={loading}
                                className="form-input"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password" className="form-label">
                                Password
                            </label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                required
                                disabled={loading}
                                className="form-input"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`btn btn-primary login-button ${loading ? 'loading' : ''}`}
                        >
                            {loading ? (
                                <>
                                    <span className="loading-spinner-small"></span>
                                    <span>Signing In...</span>
                                </>
                            ) : (
                                <>
                                    <span>🔑</span>
                                    <span>Sign In</span>
                                </>
                            )}
                        </button>
                    </form>

                    <div className="demo-section">
                        <h4>Demo Accounts</h4>
                        <div className="demo-accounts">
                            <div className="demo-account">
                                <strong className="demo-role admin">👑 Admin</strong>
                                <p>Email: <code>admin@example.com</code></p>
                                <p>Password: <code>admin123</code></p>
                                <small>Full access to all features</small>
                            </div>
                            <div className="demo-account">
                                <strong className="demo-role author">✍️ Author</strong>
                                <p>Email: <code>author@example.com</code></p>
                                <p>Password: <code>author123</code></p>
                                <small>Can create news and comment</small>
                            </div>
                            <div className="demo-account">
                                <strong className="demo-role user">👤 User</strong>
                                <p>Email: <code>user@example.com</code></p>
                                <p>Password: <code>user123</code></p>
                                <small>Can only comment</small>
                            </div>
                        </div>
                    </div>

                    <div className="back-to-home">
                        <button
                            onClick={() => navigate('/')}
                            className="btn btn-secondary"
                        >
                            <span>←</span>
                            <span>Back to Home</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
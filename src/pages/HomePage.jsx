import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import NewsCard from '../components/News/NewsCard';
import newsService from '../services/newsService';
import authService from '../services/authService';
import './HomePage.css';

const HomePage = () => {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [refreshing, setRefreshing] = useState(false);

    const isVerifiedAuthor = authService.isVerifiedAuthor();

    useEffect(() => {
        fetchNews();
    }, []);

    const fetchNews = async () => {
        try {
            setLoading(true);
            setError('');
            const data = await newsService.getAllNews();
            setNews(data);
        } catch (err) {
            setError('Failed to load news. Please check if the backend server is running.');
            console.error('Error fetching news:', err);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const handleRefresh = () => {
        setRefreshing(true);
        fetchNews();
    };

    return (
        <div className="home-page">
            <div className="container">
                {/* Hero Section */}
                <div className="hero-section">
                    <div className="hero-content">
                        <h1 className="hero-title">
                            <span>📰</span>
                            Welcome to News Portal
                        </h1>
                        <p className="hero-subtitle">
                            Stay informed with the latest news from around the world
                        </p>

                        <div className="hero-actions">
                            {isVerifiedAuthor && (
                                <Link to="/create-news" className="btn btn-primary">
                                    <span>✍️</span>
                                    <span>Create News</span>
                                </Link>
                            )}
                            <button
                                onClick={handleRefresh}
                                className="btn btn-secondary"
                                disabled={refreshing}
                            >
                                <span className={refreshing ? 'loading-spinner-small' : ''}>🔄</span>
                                <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* News Section */}
                <div className="news-section">
                    <div className="section-header">
                        <h2 className="section-title">Latest News</h2>
                        <div className="section-stats">
                            <span className="stats-count">{news.length} articles</span>
                        </div>
                    </div>

                    {loading ? (
                        <div className="loading-state">
                            <div className="loading-spinner"></div>
                            <p>Loading news...</p>
                        </div>
                    ) : error ? (
                        <div className="error-state">
                            <div className="error-icon">
                                <span>⚠️</span>
                            </div>
                            <h3>Unable to Load News</h3>
                            <p className="error-message">{error}</p>
                            <div className="error-actions">
                                <button onClick={handleRefresh} className="btn btn-primary">
                                    Try Again
                                </button>
                                <div className="error-info">
                                    <p>Make sure your backend server is running:</p>
                                    <code>http://localhost:8000</code>
                                </div>
                            </div>
                        </div>
                    ) : news.length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-icon">📰</div>
                            <h3>No News Available</h3>
                            <p>There are no news articles to display at the moment.</p>
                            {isVerifiedAuthor && (
                                <Link to="/create-news" className="btn btn-primary">
                                    Create First News
                                </Link>
                            )}
                        </div>
                    ) : (
                        <>
                            <div className="news-grid">
                                {news.map((item) => (
                                    <NewsCard key={item.id} news={item} />
                                ))}
                            </div>

                            <div className="news-footer">
                                <p className="news-tip">
                                    💡 Showing {news.length} news articles. Click on any article to read more and leave comments.
                                </p>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default HomePage;
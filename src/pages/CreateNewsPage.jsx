import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import newsService from '../services/newsService';
import './CreateNewsPage.css';

const CreateNewsPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        content: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await newsService.createNews(formData);
            alert('News created successfully!');
            navigate('/');
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                'Failed to create news. Please try again.'
            );
            console.error('Create news error:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="create-news-page">
            <div className="container">
                <div className="page-header">
                    <h1>Create New Article</h1>
                    <p>Share your news with the world</p>
                </div>

                <div className="create-news-card card">
                    {error && (
                        <div className="alert alert-error">
                            <span>⚠️</span>
                            <span>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="news-form">
                        <div className="form-group">
                            <label htmlFor="title" className="form-label">
                                Title *
                            </label>
                            <input
                                type="text"
                                id="title"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="Enter a catchy title"
                                required
                                disabled={loading}
                                className="form-input"
                                maxLength={200}
                            />
                            <div className="input-hint">
                                {formData.title.length}/200 characters
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="content" className="form-label">
                                Content *
                            </label>
                            <textarea
                                id="content"
                                name="content"
                                value={formData.content}
                                onChange={handleChange}
                                placeholder="Write your news content here..."
                                rows="12"
                                required
                                disabled={loading}
                                className="form-textarea"
                            />
                            <div className="input-hint">
                                {formData.content.length} characters
                            </div>
                        </div>

                        <div className="form-actions">
                            <button
                                type="button"
                                onClick={() => navigate('/')}
                                disabled={loading}
                                className="btn btn-secondary"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={loading || !formData.title.trim() || !formData.content.trim()}
                                className={`btn btn-primary ${loading ? 'loading' : ''}`}
                            >
                                {loading ? (
                                    <>
                                        <span className="loading-spinner-small"></span>
                                        <span>Publishing...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>📤</span>
                                        <span>Publish Article</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CreateNewsPage;

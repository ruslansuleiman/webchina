import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import newsService from '../services/newsService';
import commentService from '../services/commentService';
import authService from '../services/authService';
import './NewsPage.css';

const NewsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [news, setNews] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(true);
    const [commentLoading, setCommentLoading] = useState(false);
    const [error, setError] = useState('');

    const currentUser = authService.getCurrentUser();
    const isAuthenticated = authService.isAuthenticated();

    useEffect(() => {
        fetchNewsAndComments();
    }, [id]);

    const fetchNewsAndComments = async () => {
        try {
            setLoading(true);
            const [newsData, commentsData] = await Promise.all([
                newsService.getNewsById(id),
                commentService.getCommentsByNewsId(id),
            ]);
            setNews(newsData);
            setComments(commentsData);
        } catch (err) {
            setError('Failed to load news and comments. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        if (!newComment.trim() || !isAuthenticated) return;

        setCommentLoading(true);
        try {
            const comment = await commentService.createComment(id, newComment);
            setComments([...comments, comment]);
            setNewComment('');
        } catch (err) {
            alert('Failed to post comment. Please try again.');
            console.error(err);
        } finally {
            setCommentLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner"></div>
                <p>Loading news...</p>
            </div>
        );
    }

    if (error || !news) {
        return (
            <div className="error-container">
                <div className="error-icon">❌</div>
                <h3>News Not Found</h3>
                <p>{error || "The news you're looking for doesn't exist."}</p>
                <button onClick={() => navigate('/')} className="btn btn-primary">
                    Back to Home
                </button>
            </div>
        );
    }

    return (
        <div className="news-page">
            <div className="container">
                <button onClick={() => navigate('/')} className="back-button">
                    ← Back to News
                </button>

                <article className="news-article card">
                    <header className="article-header">
                        <div className="article-meta">
                            <span className="category">News</span>
                            <span className="date">
                {new Date(news.publication_date).toLocaleDateString()}
              </span>
                        </div>

                        <h1 className="article-title">{news.title}</h1>

                        <div className="author-info">
                            <div className="author-avatar">
                                {news.author?.name?.charAt(0) || 'A'}
                            </div>
                            <div className="author-details">
                <span className="author-name">
                  {news.author?.name || 'Anonymous'}
                </span>
                                {news.author?.is_verified && (
                                    <span className="verified-badge">✓ Verified Author</span>
                                )}
                            </div>
                        </div>
                    </header>

                    <div className="article-content">
                        {news.content.split('\n').map((paragraph, idx) => (
                            <p key={idx} className="paragraph">
                                {paragraph}
                            </p>
                        ))}
                    </div>
                </article>

                {/* Комментарии */}
                <section className="comments-section card">
                    <h2 className="comments-title">
                        Comments ({comments.length})
                    </h2>

                    {/* Форма комментария */}
                    {isAuthenticated ? (
                        <form onSubmit={handleCommentSubmit} className="comment-form">
                            <div className="form-group">
                                <label htmlFor="comment" className="form-label">
                                    Add a comment as {currentUser?.name}
                                </label>
                                <textarea
                                    id="comment"
                                    value={newComment}
                                    onChange={(e) => setNewComment(e.target.value)}
                                    placeholder="Share your thoughts..."
                                    rows="4"
                                    className="comment-input"
                                    required
                                    disabled={commentLoading}
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={commentLoading || !newComment.trim()}
                                className="btn btn-primary submit-button"
                            >
                                {commentLoading ? 'Posting...' : 'Post Comment'}
                            </button>
                        </form>
                    ) : (
                        <div className="login-prompt">
                            <p>
                                Please{' '}
                                <button
                                    onClick={() => navigate('/login')}
                                    className="login-link"
                                >
                                    login
                                </button>{' '}
                                to post a comment.
                            </p>
                        </div>
                    )}

                    {/* Список комментариев */}
                    <div className="comments-list">
                        {comments.length === 0 ? (
                            <div className="no-comments">
                                <p>No comments yet. Be the first to comment!</p>
                            </div>
                        ) : (
                            comments.map((comment) => (
                                <div key={comment.id} className="comment-card">
                                    <div className="comment-header">
                                        <div className="comment-author">
                      <span className="comment-author-name">
                        {comment.author?.name || 'Anonymous'}
                      </span>
                                            {comment.author?.is_verified && (
                                                <span className="comment-verified">✓</span>
                                            )}
                                        </div>
                                        <span className="comment-date">
                      {new Date(comment.created_at).toLocaleDateString()}
                    </span>
                                    </div>

                                    <div className="comment-body">
                                        <p>{comment.text}</p>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default NewsPage;
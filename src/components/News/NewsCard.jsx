import React from 'react';
import { Link } from 'react-router-dom';
import './NewsCard.css';

const NewsCard = ({ news }) => {
    const formatDate = (dateString) => {
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
            });
        } catch {
            return 'Unknown date';
        }
    };

    const truncateText = (text, maxLength = 150) => {
        if (!text || text.length <= maxLength) return text;
        return text.substring(0, maxLength) + '...';
    };

    return (
        <div className="news-card card">
            <div className="card-content">
                <div className="card-header">
                    <h3 className="news-title">{news.title}</h3>
                    <div className="news-meta">
                        <div className="meta-item">
                            <span>👤</span>
                            <span>{news.author?.name || 'Unknown Author'}</span>
                        </div>
                        <div className="meta-item">
                            <span>📅</span>
                            <span>{formatDate(news.publication_date)}</span>
                        </div>
                    </div>
                </div>

                <div className="card-body">
                    <p className="news-excerpt">{truncateText(news.content)}</p>
                </div>

                <div className="card-footer">
                    <Link to={`/news/${news.id}`} className="read-more">
                        Read full story
                        <span>→</span>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default NewsCard;
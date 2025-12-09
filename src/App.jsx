import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Layout/Header';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import NewsPage from './pages/NewsPage';
import CreateNewsPage from './pages/CreateNewsPage';
import authService from './services/authService';
import './styles/global.css';

// Компонент для защищенных маршрутов
const PrivateRoute = ({ children, requireAuthor = false, requireAdmin = false }) => {
    const isAuthenticated = authService.isAuthenticated();

    if (!isAuthenticated) {
        return <Navigate to="/login" />;
    }

    if (requireAdmin && !authService.isAdmin()) {
        return <Navigate to="/" />;
    }

    if (requireAuthor && !authService.isVerifiedAuthor()) {
        return <Navigate to="/" />;
    }

    return children;
};

function App() {
    return (
        <Router>
            <div className="app">
                <Header />
                <main className="main-content">
                    <Routes>
                        {/* Публичные маршруты */}
                        <Route path="/" element={<HomePage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/news/:id" element={<NewsPage />} />

                        {/* Защищенные маршруты */}
                        <Route
                            path="/create-news"
                            element={
                                <PrivateRoute requireAuthor={true}>
                                    <CreateNewsPage />
                                </PrivateRoute>
                            }
                        />

                        {/* Маршрут по умолчанию */}
                        <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                </main>

                <footer className="footer">
                    <div className="container">
                        <div className="footer-content">
                            <div className="footer-info">
                                <p>📰 News Portal - Laboratory Work 6</p>
                                <p>React + Vite + FastAPI Integration</p>
                            </div>
                            <div className="footer-links">
                                <a href="http://localhost:8000/docs" target="_blank" rel="noopener noreferrer">
                                    API Documentation
                                </a>
                                <a href="http://localhost:8000/redoc" target="_blank" rel="noopener noreferrer">
                                    ReDoc
                                </a>
                                <a href="http://localhost:5173" target="_blank" rel="noopener noreferrer">
                                    Frontend
                                </a>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </Router>
    );
}

export default App;
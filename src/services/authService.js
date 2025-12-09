import api from './api';

class AuthService {
    async login(email, password) {
        try {
            const response = await api.post('/auth/login', {
                email,
                password,
            });

            const { access_token, refresh_token, user } = response.data;

            localStorage.setItem('access_token', access_token);
            localStorage.setItem('refresh_token', refresh_token);
            localStorage.setItem('user_info', JSON.stringify(user));

            return response.data;
        } catch (error) {
            console.error('Login error:', error);
            throw error;
        }
    }

    async logout() {
        try {
            const refreshToken = localStorage.getItem('refresh_token');
            if (refreshToken) {
                await api.post('/auth/logout', {
                    refresh_token: refreshToken,
                });
            }
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            localStorage.removeItem('user_info');
        }
    }

    isAuthenticated() {
        return !!localStorage.getItem('access_token');
    }

    getCurrentUser() {
        const userStr = localStorage.getItem('user_info');
        return userStr ? JSON.parse(userStr) : null;
    }

    isVerifiedAuthor() {
        const user = this.getCurrentUser();
        return user ? user.is_verified || user.is_admin : false;
    }

    isAdmin() {
        const user = this.getCurrentUser();
        return user ? user.is_admin : false;
    }

    isRegularUser() {
        const user = this.getCurrentUser();
        return user && !user.is_admin && !user.is_verified;
    }

    getAuthHeader() {
        const token = localStorage.getItem('access_token');
        return token ? { Authorization: `Bearer ${token}` } : {};
    }

    updateUserInfo(userInfo) {
        localStorage.setItem('user_info', JSON.stringify(userInfo));
    }
}

export default new AuthService();
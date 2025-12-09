import api from './api';

class NewsService {
    async getAllNews(params = {}) {
        try {
            const { skip = 0, limit = 20 } = params;
            const response = await api.get(`/news?skip=${skip}&limit=${limit}`);
            return response.data;
        } catch (error) {
            console.error('Error fetching news:', error);
            throw error;
        }
    }

    async getNewsById(id) {
        try {
            const response = await api.get(`/news/${id}`);
            return response.data;
        } catch (error) {
            console.error(`Error fetching news ${id}:`, error);
            throw error;
        }
    }

    async createNews(newsData) {
        try {
            const response = await api.post('/news', newsData);
            return response.data;
        } catch (error) {
            console.error('Error creating news:', error);
            throw error;
        }
    }

    async updateNews(id, newsData) {
        try {
            const response = await api.put(`/news/${id}`, newsData);
            return response.data;
        } catch (error) {
            console.error(`Error updating news ${id}:`, error);
            throw error;
        }
    }

    async deleteNews(id) {
        try {
            await api.delete(`/news/${id}`);
        } catch (error) {
            console.error(`Error deleting news ${id}:`, error);
            throw error;
        }
    }
}

export default new NewsService();
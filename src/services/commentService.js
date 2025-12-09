import api from './api';

class CommentService {
    async getCommentsByNewsId(newsId) {
        try {
            const response = await api.get(`/comments?news_id=${newsId}`);
            return response.data;
        } catch (error) {
            console.error(`Error fetching comments for news ${newsId}:`, error);
            throw error;
        }
    }

    async createComment(newsId, text) {
        try {
            const response = await api.post(`/comments?news_id=${newsId}`, { text });
            return response.data;
        } catch (error) {
            console.error('Error creating comment:', error);
            throw error;
        }
    }

    async updateComment(id, text) {
        try {
            const response = await api.put(`/comments/${id}`, { text });
            return response.data;
        } catch (error) {
            console.error(`Error updating comment ${id}:`, error);
            throw error;
        }
    }

    async deleteComment(id) {
        try {
            await api.delete(`/comments/${id}`);
        } catch (error) {
            console.error(`Error deleting comment ${id}:`, error);
            throw error;
        }
    }
}

export default new CommentService();
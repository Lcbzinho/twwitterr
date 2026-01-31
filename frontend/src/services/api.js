import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

// Criar instância do axios
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar token de autenticação
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para renovar token expirado
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refresh_token');
        const response = await axios.post(`${API_BASE_URL}/token/refresh/`, {
          refresh: refreshToken,
        });

        const { access } = response.data;
        localStorage.setItem('access_token', access);

        api.defaults.headers.common.Authorization = `Bearer ${access}`;
        originalRequest.headers.Authorization = `Bearer ${access}`;

        return api(originalRequest);
      } catch (err) {
        // Token expirado, fazer logout
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        window.location.href = '/login';
        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  }
);

// Serviços de Autenticação
export const authService = {
  register: (userData) => api.post('/users/', userData),
  login: (username, password) =>
    api.post('/token/', { username, password }),
  getMe: () => api.get('/users/me/'),
};

// Serviços de Usuários
export const userService = {
  getUser: (userId) => api.get(`/users/${userId}/`),
  updateProfile: (userId, userData) =>
    api.patch(`/users/${userId}/`, userData),
  changePassword: (newPassword, oldPassword) =>
    api.post('/users/change_password/', {
      old_password: oldPassword,
      new_password: newPassword,
      new_password2: newPassword,
    }),
  follow: (userId) => api.post(`/users/${userId}/follow/`),
  unfollow: (userId) => api.post(`/users/${userId}/unfollow/`),
  getFollowers: (userId) => api.get(`/users/${userId}/followers/`),
  getFollowing: (userId) => api.get(`/users/${userId}/following/`),
  listUsers: (page = 1) => api.get('/users/', { params: { page } }),
};

// Serviços de Posts
export const postService = {
  listPosts: (page = 1) => api.get('/posts/', { params: { page } }),
  getPost: (postId) => api.get(`/posts/${postId}/`),
  createPost: (content, image = null) => {
    const formData = new FormData();
    formData.append('content', content);
    if (image) {
      formData.append('image', image);
    }
    return api.post('/posts/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  updatePost: (postId, content, image = null) => {
    const formData = new FormData();
    formData.append('content', content);
    if (image) {
      formData.append('image', image);
    }
    return api.patch(`/posts/${postId}/`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  deletePost: (postId) => api.delete(`/posts/${postId}/`),
  getFeed: (page = 1) => api.get('/posts/feed/', { params: { page } }),
  getTrending: (page = 1) => api.get('/posts/trending/', { params: { page } }),
  likePost: (postId) => api.post(`/posts/${postId}/like/`),
  unlikePost: (postId) => api.post(`/posts/${postId}/unlike/`),
};

// Serviços de Comentários
export const commentService = {
  addComment: (postId, content) =>
    api.post(`/posts/${postId}/comment/`, { content }),
  likeComment: (commentId) => api.post(`/comments/${commentId}/like/`),
  unlikeComment: (commentId) =>
    api.post(`/comments/${commentId}/unlike/`),
  updateComment: (commentId, content) =>
    api.patch(`/comments/${commentId}/`, { content }),
  deleteComment: (commentId) => api.delete(`/comments/${commentId}/`),
};

export default api;

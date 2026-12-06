import axios from 'axios';

// ==========================================
// API CONFIGURATION
// ==========================================
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// টোকেন স্টোরেজ কি (Brand Name অনুযায়ী আপডেট করা হলো)
// Note: টোকেন কি পরিবর্তন করায় ইউজারদের একবার পুনরায় লগইন করতে হবে।
const TOKEN_KEY = 'hf_token';

const client = axios.create({ 
  baseURL: API_URL, 
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  }
});

// ==========================================
// REQUEST INTERCEPTOR (টোকেন পাঠানোর জন্য)
// ==========================================
client.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ==========================================
// RESPONSE INTERCEPTOR (Global Error Handling)
// ==========================================
client.interceptors.response.use(
  (response) => response,
  (error) => {
    // যদি টোকেন এক্সপায়ার বা ইনভ্যালিড হয় (401 Unauthorized)
    if (error.response && error.response.status === 401) {
      localStorage.removeItem(TOKEN_KEY);
      
      // যদি ইউজার ইতিমধ্যে লগইন পেজে না থাকে, তবে লগইন পেজে পাঠিয়ে দেবে
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// ==========================================
// API METHODS
// ==========================================
export const api = {
  // ================= AUTH =================
  async login(email, password) {
    const res = await client.post('/api/auth/login', { email, password });
    if (res.data && res.data.token) {
      localStorage.setItem(TOKEN_KEY, res.data.token);
    }
    return res.data;
  },

  async register(data) {
    const res = await client.post('/api/auth/register', data);
    return res.data;
  },

  async me() {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return null;

    try { 
      const res = await client.get('/api/auth/me'); 
      return res.data.user || res.data; 
    } catch (err) { 
      // এক্সপায়ার হলে টোকেন মুছে ফেলবে (Response interceptor এটাও হ্যান্ডেল করবে)
      if (err.response && (err.response.status === 400 || err.response.status === 401)) {
        localStorage.removeItem(TOKEN_KEY);
      }
      return null; 
    }
  },

  logout() { 
    localStorage.removeItem(TOKEN_KEY); 
  },

  // ================= PUBLIC DATA =================
  async getStats() {
    const res = await client.get('/api/stats');
    return res.data;
  },

  async getEvents() {
    const res = await client.get('/api/events');
    return res.data;
  },

  async getGallery(category) {
    // ক্যাটাগরি 'all' বা খালি থাকলে প্যারামিটার ছাড়া রিকোয়েস্ট যাবে
    const params = (category && category !== 'all') ? { category } : {};
    const res = await client.get('/api/gallery', { params });
    return res.data;
  },

  async getCommittee() {
    const res = await client.get('/api/committee');
    return res.data;
  },

  async getNotices() {
    const res = await client.get('/api/notices');
    return res.data;
  },

  async getReviews() {
    const res = await client.get('/api/reviews');
    return res.data;
  },

  async submitReview(data) {
    const res = await client.post('/api/reviews', data);
    return res.data;
  },

  async sendContact(data) {
    const res = await client.post('/api/contact', data);
    return res.data;
  },

  // ================= ADMIN: MEMBERS =================
  async getMembers() {
    const res = await client.get('/api/admin/members');
    return res.data;
  },
  
  async approveMember(id) {
    const res = await client.patch(`/api/admin/members/${id}/approve`);
    return res.data;
  },
  
  async deleteMember(id) {
    const res = await client.delete(`/api/admin/members/${id}`);
    return res.data;
  },

  // ================= ADMIN: EVENTS =================
  async createEvent(data) {
    const res = await client.post('/api/admin/events', data);
    return res.data;
  },
  
  async deleteEvent(id) {
    const res = await client.delete(`/api/admin/events/${id}`);
    return res.data;
  },

  // ================= ADMIN: GALLERY =================
  async uploadGallery(formData) {
    // FormData পাঠানোর সময় Content-Type অটোমেটিক সেট হয়, তবে নিশ্চিত করার জন্য
    const res = await client.post('/api/admin/gallery', formData, { 
      headers: { 'Content-Type': 'multipart/form-data' } 
    });
    return res.data;
  },
  
  async deleteGalleryItem(id) {
    const res = await client.delete(`/api/admin/gallery/${id}`);
    return res.data;
  },

  // ================= ADMIN: COMMITTEE =================
  async createCommittee(data) {
    const res = await client.post('/api/admin/committee', data);
    return res.data;
  },
  
  async deleteCommittee(id) {
    const res = await client.delete(`/api/admin/committee/${id}`);
    return res.data;
  },

  // ================= ADMIN: REVIEWS =================
  async getAdminReviews() {
    const res = await client.get('/api/admin/reviews');
    return res.data;
  },
  
  async approveReview(id) {
    const res = await client.patch(`/api/admin/reviews/${id}/approve`);
    return res.data;
  },
  
  async deleteReview(id) {
    const res = await client.delete(`/api/admin/reviews/${id}`);
    return res.data;
  },

  // ================= ADMIN: CONFIG =================
  async updateConfig(data) {
    const res = await client.post('/api/admin/config', data);
    return res.data;
  }
};
import { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ==========================================
  // Initial Auth Check (App Load হলে একবার চলবে)
  // ==========================================
  useEffect(() => {
    // api.me() ফাংশনটি ইতিমধ্যেই ভেতরে টোকেন চেক করে, 
    // টোকেন না থাকলে বা এক্সপায়ার হলে null রিটার্ন করে।
    api.me()
      .then((u) => {
        setUser(u);
      })
      .catch((err) => {
        console.error("Auth check failed:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // ==========================================
  // Login Function
  // ==========================================
  const login = async (email, password) => {
    // api.login() ফাংশনটি টোকেন সেভ করার কাজটি নিজেই করে নেয়।
    const res = await api.login(email, password);
    
    // ইউজার স্টেট আপডেট করা
    setUser(res.user || res); 
    
    return res.user || res;
  };

  // ==========================================
  // Logout Function
  // ==========================================
  const logout = () => { 
    api.logout(); // api.js থেকে টোকেন রিমুভ হবে
    setUser(null); // স্টেট ক্লিয়ার হবে
    
    // পেজ রিলোড বা রিডাইরেক্ট করে দিলে সবচেয়ে ভালো কাজ করে
    window.location.href = '/login'; 
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
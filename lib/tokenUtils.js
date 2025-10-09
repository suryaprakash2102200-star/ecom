// Token utility functions for frontend
export const getStoredToken = () => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('token');
};

export const setStoredToken = (token) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('token', token);
};

export const removeStoredToken = () => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('token');
};

export const isTokenExpired = (token) => {
  if (!token) return true;
  
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const currentTime = Date.now() / 1000;
    return payload.exp < currentTime;
  } catch (error) {
    return true;
  }
};

export const getAuthHeaders = () => {
  const token = getStoredToken();
  if (!token || isTokenExpired(token)) {
    removeStoredToken();
    return {};
  }
  
  return {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  };
};

export const handleAuthError = (error) => {
  if (error?.error === 'Invalid or expired token' || error?.error === 'Access token required') {
    removeStoredToken();
    // Redirect to login page
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
  }
};

// export const isLoggedIn = () => {
//   return !!localStorage.getItem("token");
// };




export const isLoggedIn = (): boolean => {
  if (typeof window === 'undefined') return false;
  
  const token = localStorage.getItem('token');
  if (!token) return false;

  // Optional: Check if token is expired (if you have JWT expiry)
  try {
    // If you're using JWT, you can decode and check expiry here
    // const decoded = jwtDecode(token);
    // return decoded.exp > Date.now() / 1000;
    return true;
  } catch (error) {
    console.error('Error checking token:', error);
    return false;
  }
};

export const getToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('token');
};

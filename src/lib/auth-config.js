// Configuración de autenticación para diferentes entornos
export const getAuthCallbackUrl = () => {
  if (typeof window !== 'undefined') {
    // Cliente
    const origin = window.location.origin;
    return `${origin}/auth/callback`;
  } else {
    // Servidor
    const isProduction = process.env.NODE_ENV === 'production';
    if (isProduction) {
      return process.env.NEXT_PUBLIC_SITE_URL 
        ? `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`
        : 'https://remotto.ai/auth/callback';
    }
    return 'http://localhost:3000/auth/callback';
  }
};

export const getSiteUrl = () => {
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }
  
  const isProduction = process.env.NODE_ENV === 'production';
  if (isProduction) {
    return process.env.NEXT_PUBLIC_SITE_URL || 'https://remotto.ai';
  }
  return 'http://localhost:3000';
};
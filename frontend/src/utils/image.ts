export const getEntityImageUrl = (type: 'items' | 'drawers', id: number) => {
  const token = localStorage.getItem('token') || '';
  const envApiUrl = import.meta.env.VITE_API_URL;
  const hostname = window.location.hostname;
  const shouldUseRuntime =
    !!envApiUrl &&
    envApiUrl.includes('localhost') &&
    hostname !== 'localhost' &&
    hostname !== '127.0.0.1';
  const apiUrl = shouldUseRuntime
    ? `${window.location.origin}/api`
    : envApiUrl || `${window.location.origin}/api`;
  return `${apiUrl}/${type}/${id}/image?token=${encodeURIComponent(token)}`;
};

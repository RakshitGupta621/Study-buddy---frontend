// src/services/api.js
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const uploadDocument = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await api.post('/documents/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const generateSummary = async (documentId) => {
  const response = await api.post(`/documents/${documentId}/summary`);
  return response.data;
};

export const generateFlashcards = async (documentId) => {
  const response = await api.post(`/documents/${documentId}/flashcards`);
  return response.data;
};

export const chatWithDocument = async (documentId, question) => {
  const response = await api.post(`/documents/${documentId}/chat`, { question });
  return response.data;
};

export const getDocuments = async () => {
  const response = await api.get('/documents');
  return response.data;
};

export const deleteDocument = async (documentId) => {
  const response = await api.delete(`/documents/${documentId}`);
  return response.data;
};

export default api;
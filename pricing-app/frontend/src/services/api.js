import axios from 'axios';

const API_URL = 'http://localhost:8000';

export const uploadBaseA = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await axios.post(`${API_URL}/upload-base-a`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const getResults = async (fileId) => {
  const response = await axios.get(`${API_URL}/results/${fileId}`);
  return response.data;
};

export const updateResult = async (rowId, updateData) => {
  const response = await axios.patch(`${API_URL}/results/${rowId}`, updateData);
  return response.data;
};

export const saveResults = async (fileId) => {
  const response = await axios.post(`${API_URL}/save/${fileId}`);
  return response.data;
};

export const getHistory = async () => {
  const response = await axios.get(`${API_URL}/history`);
  return response.data;
};

export const getHistoryDetail = async (historyId) => {
  const response = await axios.get(`${API_URL}/history/${historyId}/detail`);
  return response.data;
};

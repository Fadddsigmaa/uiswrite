import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

// Fungsi untuk mendapatkan Header Authorization secara dinamis
const getAuthHeader = () => {
    const token = localStorage.getItem('token');
    return {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json'
    };
};

// Pastikan export nama fungsi ini benar
export const paraphraseText = async (input_text, level, mode) => {
    return await axios.post(`${API_URL}/paraphrase`,
        { input_text, level, mode },
        { headers: getAuthHeader() }
    );
};

export const getHistory = async () => {
    return await axios.get(`${API_URL}/history`, {
        headers: getAuthHeader()
    });
};

export const deleteHistoryData = async (id) => {
    return await axios.delete(`${API_URL}/paraphrase/${id}`, {
        headers: getAuthHeader()
    });
};

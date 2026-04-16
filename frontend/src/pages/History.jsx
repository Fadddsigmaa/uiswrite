import React, { useEffect, useState } from 'react';
import axios from 'axios';

const History = () => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('http://localhost:8000/api/history', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setHistory(res.data.data.data); // Karena Laravel menggunakan pagination
        } catch (err) {
            console.error("Gagal mengambil riwayat");
        } finally {
            setLoading(false);
        }
    };

    // 🔥 FITUR HAPUS
    const handleDelete = async (id) => {
        if (!window.confirm("Yakin ingin menghapus riwayat ini?")) return;

        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:8000/api/paraphrase/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            // Update list setelah hapus
            setHistory(history.filter(item => item.id !== id));
            alert("Berhasil dihapus");
        } catch (err) {
            alert("Gagal menghapus");
        }
    };

    if (loading) return <div className="container mt-5">Memuat riwayat...</div>;

    return (
        <div className="container mt-5">
            <h3 className="mb-4 fw-bold">Riwayat Parafrase</h3>
            <div className="table-responsive">
                <table className="table table-hover bg-white shadow-sm rounded">
                    <thead className="table-primary">
                        <tr>
                            <th>Teks Asli (Awal)</th>
                            <th>Level</th>
                            <th>Mode</th>
                            <th>Tanggal</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {history.map((item) => (
                            <tr key={item.id}>
                                <td>{item.input_text.substring(0, 50)}...</td>
                                <td><span className="badge bg-info">{item.level}</span></td>
                                <td><span className="badge bg-secondary">{item.mode}</span></td>
                                <td>{new Date(item.created_at).toLocaleDateString('id-ID')}</td>
                                <td>
                                    <button
                                        onClick={() => window.location.href = `/history/${item.id}`}
                                        className="btn btn-sm btn-primary me-2"
                                    >
                                        Detail
                                    </button>
                                    <button
                                        onClick={() => handleDelete(item.id)}
                                        className="btn btn-sm btn-danger"
                                    >
                                        Hapus
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default History;

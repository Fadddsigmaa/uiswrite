import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const History = () => {
    const [histories, setHistories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('token');

            const res = await axios.get('http://localhost:8000/api/paraphrase', {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json' // TAMBAHAN WAJIB
                }
            });

            let finalData = [];
            if (res.data && res.data.success) {
                const rawData = res.data.data;
                if (Array.isArray(rawData)) {
                    finalData = rawData;
                } else if (rawData && Array.isArray(rawData.data)) {
                    finalData = rawData.data;
                }
            }

            setHistories(finalData);
            setError(null);
        } catch (err) {
            console.error("Gagal ambil history:", err);
            if (err.response && err.response.status === 401) {
                setError("Sesi (Token) Anda tidak valid. Silakan Logout dan Login ulang.");
            } else {
                setError("Gagal terhubung ke server.");
            }
            setHistories([]);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Hapus riwayat ini?")) return;
        try {
            const token = localStorage.getItem('token');

            await axios.delete(`http://localhost:8000/api/paraphrase/${id}`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json' // TAMBAHAN WAJIB
                }
            });

            setHistories(prev => prev.filter(h => h.id !== id));
        } catch (err) {
            console.error("Gagal hapus data:", err);
            alert("Gagal menghapus.");
        }
    };

    if (loading) return (
        <div className="container mt-5 text-center">
            <div className="spinner-border text-primary"></div>
            <p className="mt-2 text-muted">Memuat Riwayat...</p>
        </div>
    );

    return (
        <div className="container mt-4" style={{ minHeight: '80vh' }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="fw-bold">Riwayat <span className="text-primary">Parafrase</span></h3>
                <button className="btn btn-sm btn-outline-primary rounded-pill px-3" onClick={fetchData}>
                    <i className="bi bi-arrow-clockwise"></i> Refresh
                </button>
            </div>

            {error && <div className="alert alert-danger shadow-sm">{error}</div>}

            {histories.length > 0 ? (
                <div className="table-responsive shadow-sm rounded-3">
                    <table className="table table-hover bg-white mb-0 align-middle">
                        <thead className="table-dark">
                            <tr>
                                <th className="ps-4 py-3">Tanggal</th>
                                <th className="py-3">Teks Asli</th>
                                <th className="py-3">Level</th>
                                <th className="text-end pe-4 py-3">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {histories.map((h) => (
                                <tr key={h.id}>
                                    <td className="ps-4 text-muted small">
                                        {h.created_at ? new Date(h.created_at).toLocaleDateString('id-ID', {
                                            day: '2-digit', month: 'short', year: 'numeric'
                                        }) : '-'}
                                    </td>
                                    <td>
                                        <div className="text-truncate" style={{maxWidth: '350px'}}>
                                            {h.input_text}
                                        </div>
                                    </td>
                                    <td>
                                        <span className={`badge border text-dark bg-light`}>
                                            {h.level}
                                        </span>
                                    </td>
                                    <td className="text-end pe-4">
                                        <div className="btn-group">
                                            <Link to={`/history/${h.id}`} className="btn btn-sm btn-outline-primary">
                                                Detail
                                            </Link>
                                            <button onClick={() => handleDelete(h.id)} className="btn btn-sm btn-outline-danger">
                                                Hapus
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="card p-5 text-center border-0 shadow-sm rounded-4 bg-light">
                    <i className="bi bi-journal-x fs-1 text-muted mb-3"></i>
                    <h5 className="text-muted">Belum ada riwayat ditemukan</h5>
                    <p className="small text-secondary mb-4">Hasil parafrase Anda akan tersimpan otomatis di sini.</p>
                    <Link to="/" className="btn btn-primary btn-md mx-auto px-4 rounded-pill shadow-sm">
                        Mulai Parafrase Baru
                    </Link>
                </div>
            )}
        </div>
    );
};

export default History;

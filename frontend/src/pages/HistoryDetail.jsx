import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const HistoryDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDetail = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get(`http://localhost:8000/api/paraphrase/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setData(res.data.data);
            } catch (err) {
                alert("Data tidak ditemukan");
                navigate('/history');
            } finally {
                setLoading(false);
            }
        };
        fetchDetail();
    }, [id, navigate]);

    if (loading) return <div className="container mt-5 text-center">Memuat Detail...</div>;
    if (!data) return null;

    return (
        <div className="container mt-5 mb-5">
            <button className="btn btn-outline-secondary mb-4" onClick={() => navigate('/history')}>
                ← Kembali ke Riwayat
            </button>

            <div className="row">
                <div className="col-md-6">
                    <div className="card shadow-sm mb-4">
                        <div className="card-header bg-dark text-white fw-bold">Teks Asli</div>
                        <div className="card-body bg-light" style={{ whiteSpace: 'pre-wrap' }}>
                            {data.input_text}
                        </div>
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="card shadow-sm border-success mb-4">
                        <div className="card-header bg-success text-white fw-bold">Hasil Parafrase</div>
                        <div className="card-body">
                            <div className="p-3 bg-white border rounded mb-3" style={{ whiteSpace: 'pre-wrap' }}>
                                {data.output_text}
                            </div>

                            {/* Tampilkan Kotak Kuning dari Riwayat */}
                            {data.details && data.details.length > 0 && (
                                <div className="mt-3">
                                    <h6 className="small fw-bold">Kata yang diubah:</h6>
                                    <div className="d-flex flex-wrap gap-2">
                                        {data.details.map((d, i) => (
                                            <span key={i} className="badge bg-warning text-dark border">
                                                {d.kata_asli} → {d.kata_hasil}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div className="mt-4 pt-3 border-top">
                                <p className="small text-muted mb-1">Informasi:</p>
                                <span className="badge bg-info me-2">Level: {data.level}</span>
                                <span className="badge bg-secondary">Mode: {data.mode}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HistoryDetail;

import React, { useState, useEffect } from 'react';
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
                if (res.data.success) {
                    setData(res.data.data);
                }
            } catch (err) {
                console.error("Gagal memuat detail", err);
                alert("Data tidak ditemukan");
                navigate('/history');
            } finally {
                setLoading(false);
            }
        };
        fetchDetail();
    }, [id, navigate]);

    if (loading) return <div className="container mt-5 text-center"><div className="spinner-border"></div></div>;
    if (!data) return null;

    return (
        <div className="container mt-4 mb-5">
            <button className="btn btn-sm btn-light mb-3" onClick={() => navigate('/history')}>
                <i className="bi bi-arrow-left"></i> Kembali ke Riwayat
            </button>

            <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
                <div className="card-header bg-primary text-white p-4">
                    <h4 className="mb-1">Detail Parafrase</h4>
                    <p className="mb-0 small opacity-75">
                        Dibuat pada: {new Date(data.created_at).toLocaleString('id-ID')} | Mode: {data.mode}
                    </p>
                </div>
                <div className="card-body p-4">
                    <div className="row">
                        {/* Teks Asli */}
                        <div className="col-md-6 mb-4">
                            <label className="fw-bold mb-2 text-muted text-uppercase small">Teks Asli</label>
                            <div className="p-3 bg-light rounded-3 border" style={{ minHeight: '200px', whiteSpace: 'pre-wrap' }}>
                                {data.input_text}
                            </div>
                        </div>

                        {/* Teks Hasil */}
                        <div className="col-md-6 mb-4">
                            <label className="fw-bold mb-2 text-primary text-uppercase small">Hasil Parafrase</label>
                            <div className="p-3 bg-white rounded-3 border border-primary" style={{ minHeight: '200px', whiteSpace: 'pre-wrap' }}>
                                {data.output_text}
                            </div>
                        </div>
                    </div>

                    {/* Tabel Perubahan Kata (Mapping dari paraphrase_details) */}
                    {data.details && data.details.length > 0 && (
                        <div className="mt-4">
                            <label className="fw-bold mb-2 text-muted text-uppercase small">Perubahan Kata Kunci</label>
                            <div className="table-responsive">
                                <table className="table table-sm table-bordered">
                                    <thead className="table-light">
                                        <tr>
                                            <th>Kata Asli</th>
                                            <th>Diubah Menjadi</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.details.map((detail, index) => (
                                            <tr key={index}>
                                                <td className="text-danger"><s>{detail.kata_asli}</s></td>
                                                <td className="text-success fw-bold">{detail.kata_hasil}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
                <div className="card-footer bg-white p-3 text-end">
                    <button className="btn btn-success" onClick={() => window.print()}>
                        <i className="bi bi-printer me-2"></i> Cetak ke PDF
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HistoryDetail;

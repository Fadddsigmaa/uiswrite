import React, { useState } from 'react';
import axios from 'axios';
import { paraphraseText } from '../services/api';

const Home = () => {
    const [inputText, setInputText] = useState('');
    const [level, setLevel] = useState('sedang');
    const [mode, setMode] = useState('rule_based');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleParaphrase = async () => {
        if (inputText.length < 20) {
            setError('Teks minimal 20 karakter.');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const response = await paraphraseText(inputText, level, mode);

            // Cek di console browser apakah 'changes' ada isinya
            console.log("Response Data:", response.data.data);

            setResult(response.data.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Terjadi kesalahan pada server.');
        } finally {
            setLoading(false);
        }
    };

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);

        try {
            const token = localStorage.getItem('token');
            const res = await axios.post('http://localhost:8000/api/paraphrase/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${token}`
                }
            });
            setInputText(res.data.content);
            alert('File berhasil dimuat!');
        } catch (err) {
            alert('Gagal upload file.');
        }
    };

    const downloadTxt = () => {
        if (!result) return;
        const element = document.createElement("a");
        const file = new Blob([result.output_text], {type: 'text/plain'});
        element.href = URL.createObjectURL(file);
        element.download = "hasil-parafrase.txt";
        document.body.appendChild(element);
        element.click();
    };

    return (
        <div className="container mt-5">
            <div className="row">
                {/* --- SEKSI INPUT --- */}
                <div className="col-md-6">
                    <div className="card shadow-sm border-0">
                        <div className="card-header bg-primary text-white fw-bold">Input Teks Ilmiah</div>
                        <div className="card-body">
                            <div className="mb-3">
                                <label className="form-label small fw-bold">Unggah File (.txt)</label>
                                <input
                                    type="file"
                                    accept=".txt"
                                    className="form-control form-control-sm"
                                    onChange={handleFileUpload}
                                />
                            </div>

                            <textarea
                                className="form-control mb-3"
                                rows="10"
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                placeholder="Ketik atau tempel teks di sini..."
                            ></textarea>

                            <div className="row g-2">
                                <div className="col-md-6">
                                    <label className="form-label small fw-bold">Level</label>
                                    <select className="form-select" value={level} onChange={(e) => setLevel(e.target.value)}>
                                        <option value="ringan">Ringan</option>
                                        <option value="sedang">Sedang</option>
                                        <option value="formal">Formal</option>
                                    </select>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label small fw-bold">Mode</label>
                                    <select className="form-select" value={mode} onChange={(e) => setMode(e.target.value)}>
                                        <option value="rule_based">Rule-Based</option>
                                        <option value="ai">AI (Gemini)</option>
                                    </select>
                                </div>
                            </div>

                            <button className="btn btn-primary w-100 mt-4 fw-bold" onClick={handleParaphrase} disabled={loading}>
                                {loading ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm me-2"></span>
                                        Memproses...
                                    </>
                                ) : 'Parafrase Sekarang'}
                            </button>
                        </div>
                    </div>
                </div>

                {/* --- SEKSI OUTPUT --- */}
                <div className="col-md-6">
                    <div className="card shadow-sm border-0" style={{ minHeight: '435px' }}>
                        <div className="card-header bg-success text-white fw-bold">Hasil Parafrase</div>
                        <div className="card-body bg-light">
                            {error && <div className="alert alert-danger">{error}</div>}

                            {result ? (
                                <div>
                                    <div className="p-3 bg-white border rounded shadow-sm mb-3" style={{ whiteSpace: 'pre-wrap' }}>
                                        {result.output_text}
                                    </div>

                                    {/* SEKSI KOTAK KUNING (BAGIAN YANG DIPERBAIKI) */}
                                    {result.changes && result.changes.length > 0 ? (
                                        <div className="mt-3">
                                            <h6 className="small fw-bold">Kata yang diubah:</h6>
                                            <div className="d-flex flex-wrap gap-2">
                                                {result.changes.map((d, i) => (
                                                    <span key={i} className="badge bg-warning text-dark border">
                                                        {d.kata_asli} → {d.kata_hasil}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    ) : (
                                        mode === 'rule_based' && !loading && (
                                            <p className="text-muted small mt-2"><i>Tidak ada kata yang ditemukan di database sinonim.</i></p>
                                        )
                                    )}

                                    {mode === 'ai' && (
                                        <div className="alert alert-info py-2 small mt-2">
                                            Mode AI melakukan restrukturisasi kalimat secara otomatis.
                                        </div>
                                    )}

                                    <div className="mt-4 d-flex gap-2">
                                        <button className="btn btn-outline-secondary btn-sm" onClick={() => {
                                            navigator.clipboard.writeText(result.output_text);
                                            alert('Teks berhasil disalin!');
                                        }}>
                                            Salin Teks
                                        </button>
                                        <button className="btn btn-success btn-sm" onClick={downloadTxt}>
                                            Unduh .TXT
                                        </button>
                                        <button className="btn btn-danger btn-sm" onClick={() => window.print()}>
                                            Cetak / PDF
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center mt-5 text-muted">
                                    <p>Hasil akan muncul di sini setelah diproses.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;

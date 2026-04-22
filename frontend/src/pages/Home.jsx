import React, { useState } from 'react';
import axios from 'axios';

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
            // AMBIL TOKEN DARI BROWSER
            const token = localStorage.getItem('token');

            // KIRIM REQUEST BESERTA TOKEN
            const response = await axios.post('http://localhost:8000/api/paraphrase', {
                text: inputText,
                input_text: inputText, // Ditambahkan berjaga-jaga jika backend meminta nama ini
                level: level,
                mode: mode
            }, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json' // WAJIB ADA
                }
            });

            console.log("Response Data:", response.data.data);
            setResult(response.data.data);
        } catch (err) {
            // Tangkap error jika token tidak valid
            if (err.response && err.response.status === 401) {
                setError('Sesi habis (Unauthenticated). Silakan Logout lalu Login kembali.');
            } else {
                setError(err.response?.data?.message || 'Terjadi kesalahan pada server.');
            }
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
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json'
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
        <div className="container mt-4 mb-5">
            <div className="text-center mb-5">
                <h2 className="fw-bold text-dark">Professional <span className="text-primary">Paraphraser</span></h2>
                <p className="text-muted">Optimalkan teks ilmiah Anda dengan algoritma cerdas.</p>
            </div>

            <div className="row g-4">
                <div className="col-lg-6">
                    <div className="card shadow-sm border-0 h-100">
                        <div className="card-header bg-white border-bottom py-3">
                            <h6 className="mb-0 fw-bold text-primary">
                                <i className="bi bi-pencil-square me-2"></i>Editor Sumber
                            </h6>
                        </div>
                        <div className="card-body p-4">
                            <div className="mb-4 p-3 bg-light rounded-3 border border-dashed text-center">
                                <label className="form-label small fw-bold d-block mb-2 text-secondary text-uppercase">Unggah Dokumen (.txt)</label>
                                <input type="file" accept=".txt" className="form-control form-control-sm shadow-none" onChange={handleFileUpload} />
                            </div>

                            <textarea
                                className="form-control mb-3 p-3 shadow-none"
                                rows="12"
                                style={{ resize: 'none' }}
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                placeholder="Ketik atau tempel teks ilmiah di sini..."
                            ></textarea>

                            <div className="row g-3">
                                <div className="col-md-6">
                                    <label className="form-label small fw-bold text-muted">Intensitas Perubahan</label>
                                    <select className="form-select bg-light border-0 shadow-none" value={level} onChange={(e) => setLevel(e.target.value)}>
                                        <option value="ringan">Ringan (Minimalis)</option>
                                        <option value="sedang">Sedang (Standard)</option>
                                        <option value="formal">Formal (Akademis)</option>
                                    </select>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label small fw-bold text-muted">Metode Pemrosesan</label>
                                    <select className="form-select bg-light border-0 shadow-none" value={mode} onChange={(e) => setMode(e.target.value)}>
                                        <option value="rule_based">Smart Rule-Based</option>
                                        <option value="ai">AI Engine (Gemini)</option>
                                    </select>
                                </div>
                            </div>

                            <button className="btn btn-primary w-100 mt-4 fw-bold py-3 shadow-sm" onClick={handleParaphrase} disabled={loading}>
                                {loading ? (
                                    <><span className="spinner-border spinner-border-sm me-2"></span>Sedang Memproses...</>
                                ) : (
                                    <>PROSES PARAFRASE SEKARANG</>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                <div className="col-lg-6">
                    <div className="card shadow-sm border-0 h-100">
                        <div className="card-header bg-white border-bottom py-3">
                            <h6 className="mb-0 fw-bold text-success">
                                <i className="bi bi-check2-circle me-2"></i>Hasil Optimasi
                            </h6>
                        </div>
                        <div className="card-body p-4 bg-white d-flex flex-column">
                            {error && <div className="alert alert-danger border-0 shadow-sm">{error}</div>}

                            {result ? (
                                <div className="d-flex flex-column h-100">
                                    <div className="output-container rounded-3 mb-4 shadow-sm border p-3 bg-light">
                                        {result.output_text}
                                    </div>

                                    {result.changes && result.changes.length > 0 ? (
                                        <div className="bg-warning bg-opacity-10 p-4 rounded-3 mb-4 border border-warning border-opacity-25">
                                            <h6 className="small fw-bold text-dark mb-3">
                                                <i className="bi bi-info-circle-fill me-2 text-warning"></i>Kosa Kata yang Ditingkatkan:
                                            </h6>
                                            <div className="d-flex flex-wrap gap-2">
                                                {result.changes.map((d, i) => (
                                                    <span key={i} className="badge bg-white text-dark border shadow-sm px-3 py-2 fw-normal" style={{borderRadius: '8px'}}>
                                                        <span className="text-muted">{d.kata_asli}</span>
                                                        <i className="bi bi-arrow-right mx-2 text-primary"></i>
                                                        <span className="fw-bold">{d.kata_hasil}</span>
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    ) : (
                                        mode === 'rule_based' && !loading && (
                                            <div className="alert alert-light border small text-muted text-center">
                                                Teks sudah optimal berdasarkan database sinonim saat ini.
                                            </div>
                                        )
                                    )}

                                    <div className="mt-auto pt-3 d-flex flex-wrap gap-2">
                                        <button className="btn btn-outline-dark flex-grow-1 fw-bold py-2" onClick={() => {
                                            navigator.clipboard.writeText(result.output_text);
                                            alert('Teks berhasil disalin!');
                                        }}>
                                            <i className="bi bi-clipboard me-2"></i>Salin Teks
                                        </button>
                                        <button className="btn btn-success flex-grow-1 fw-bold py-2" onClick={downloadTxt}>
                                            <i className="bi bi-download me-2"></i>Download TXT
                                        </button>
                                        <button className="btn btn-outline-primary fw-bold py-2 px-3" onClick={() => window.print()}>
                                            <i className="bi bi-printer"></i>
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center text-center text-muted py-5">
                                    <div className="bg-light rounded-circle p-4 mb-3">
                                        <i className="bi bi-stars fs-1 text-primary"></i>
                                    </div>
                                    <p className="fw-bold mb-1">Siap untuk Memulai?</p>
                                    <p className="small px-4 text-muted">Hasil parafrase Anda akan tampil secara otomatis di area ini setelah Anda menekan tombol proses.</p>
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

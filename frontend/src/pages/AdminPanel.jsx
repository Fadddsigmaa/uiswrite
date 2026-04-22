import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminPanel = () => {
    const [synonyms, setSynonyms] = useState([]);
    const [formData, setFormData] = useState({ kata_asli: '', kata_sinonim: '' });
    const token = localStorage.getItem('token');

    useEffect(() => {
        fetchSynonyms();
    }, []);

    const fetchSynonyms = async () => {
        const res = await axios.get('http://localhost:8000/api/synonyms', {
            headers: { Authorization: `Bearer ${token}` }
        });
        setSynonyms(res.data.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8000/api/synonyms', formData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setFormData({ kata_asli: '', kata_sinonim: '' });
            fetchSynonyms();
            alert("Berhasil menambah kata!");
        } catch (err) { alert("Gagal menambah kata"); }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Hapus kata ini?")) {
            await axios.delete(`http://localhost:8000/api/synonyms/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchSynonyms();
        }
    };

    return (
        <div className="container mt-4">
            <h3 className="fw-bold mb-4">Admin Panel <span className="text-primary">Database Sinonim</span></h3>

            <div className="card shadow-sm mb-4 border-0 rounded-4">
                <div className="card-body">
                    <form onSubmit={handleSubmit} className="row g-3">
                        <div className="col-md-5">
                            <input type="text" className="form-control" placeholder="Kata Asli (Contoh: Menggunakan)"
                                value={formData.kata_asli} onChange={(e) => setFormData({...formData, kata_asli: e.target.value})} required />
                        </div>
                        <div className="col-md-5">
                            <input type="text" className="form-control" placeholder="Sinonim (Contoh: Memanfaatkan)"
                                value={formData.kata_sinonim} onChange={(e) => setFormData({...formData, kata_sinonim: e.target.value})} required />
                        </div>
                        <div className="col-md-2">
                            <button type="submit" className="btn btn-primary w-100">Tambah</button>
                        </div>
                    </form>
                </div>
            </div>

            <div className="table-responsive shadow-sm rounded-3">
                <table className="table table-hover bg-white mb-0">
                    <thead className="table-dark">
                        <tr>
                            <th>Kata Asli</th>
                            <th>Sinonim</th>
                            <th className="text-end">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {synonyms.map((s) => (
                            <tr key={s.id}>
                                <td>{s.kata_asli}</td>
                                <td>{s.kata_sinonim}</td>
                                <td className="text-end">
                                    <button onClick={() => handleDelete(s.id)} className="btn btn-sm btn-outline-danger">Hapus</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminPanel;

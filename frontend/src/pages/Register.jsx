import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        password_confirmation: ''
    });
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8000/api/register', formData);
            alert('Registrasi Berhasil! Silakan Login.');
            navigate('/login');
        } catch (err) {
            setError(err.response.data);
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-4">
                    <div className="card shadow-sm border-0">
                        <div className="card-body p-4">
                            <h4 className="text-center mb-4 fw-bold">Daftar Akun</h4>
                            <form onSubmit={handleRegister}>
                                <div className="mb-3">
                                    <label className="small fw-bold">Nama Lengkap</label>
                                    <input type="text" className="form-control"
                                        onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                                    {error?.name && <small className="text-danger">{error.name[0]}</small>}
                                </div>
                                <div className="mb-3">
                                    <label className="small fw-bold">Email</label>
                                    <input type="email" className="form-control"
                                        onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                                    {error?.email && <small className="text-danger">{error.email[0]}</small>}
                                </div>
                                <div className="mb-3">
                                    <label className="small fw-bold">Password</label>
                                    <input type="password" className="form-control"
                                        onChange={(e) => setFormData({...formData, password: e.target.value})} required />
                                    {error?.password && <small className="text-danger">{error.password[0]}</small>}
                                </div>
                                <div className="mb-3">
                                    <label className="small fw-bold">Konfirmasi Password</label>
                                    <input type="password" className="form-control"
                                        onChange={(e) => setFormData({...formData, password_confirmation: e.target.value})} required />
                                </div>
                                <button type="submit" className="btn btn-primary w-100 fw-bold">Daftar Sekarang</button>
                            </form>
                            <hr />
                            <p className="text-center small">Sudah punya akun? <a href="/login">Login</a></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;

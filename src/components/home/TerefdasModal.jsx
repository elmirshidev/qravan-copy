import React from 'react';
import { useNavigate } from 'react-router-dom';

const TerefdasModal = () => {
    const navigate = useNavigate();

    const mekanlar = [
        "Bütün Məkanlar",
        "Kofeşop",
        "Gözəllik və Baxım",
        "Çiçək",
        "Oyun klubu",
        "Əyləncə",
        "Ətir",
        "İçki",
        "Restoran",
        "Restobar",
        "Sağlamlıq və Fitness",
        "Çimərlik",
        "Elektron Siqaret",
        "Geyim",
        "Baytarlıq",
        "Kino",
        "Kitab",
        "Qorxu Evi",
        "Şərab evi",
        "Mobil aksesuar",
        "Bijuteriya"
    ];

    const siralanmisMekanlar = [...mekanlar].sort((a, b) => a.localeCompare(b, "az"));

    const handleMekanClick = (mekan) => {
        const modalElement = document.getElementById('TerefdasModal');
        const modal = window.bootstrap?.Modal.getInstance(modalElement) || new window.bootstrap.Modal(modalElement);
        modal.hide();
        navigate(`/mekan/${encodeURIComponent(mekan)}`);
    };

    return (
        <div className="terefdasmodal modal fade" id="TerefdasModal" tabIndex={-1} aria-labelledby="exampleModalLabel">
            <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
                <div className="modal-content">
                    <div className="modal-header">
                        <h1 className="modal-title fs-5" id="exampleModalLabel">Tərəfdaş Məkanlar</h1>
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
                    </div>
                    <div className="modal-body pt-1">
                        <ul className="list-group list-group-flush">
                            {siralanmisMekanlar.map((mekan, index) => (
                                <li
                                    key={index}
                                    className="list-group-item border-0 border-bottom text-decoration-none text-black"
                                    role="button"
                                    onClick={() => handleMekanClick(mekan)}
                                >
                                    {mekan}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TerefdasModal;

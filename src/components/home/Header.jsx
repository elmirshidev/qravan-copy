import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import { Link as ScrollLink } from "react-scroll";
import EmekdasBtnModal from './EmekdasBtnModal';
import TerefdasModal from './TerefdasModal';
import EmekdasModalHero from './EmekdasModalHero'
import TerefdasModalHero from './TerefdasModalHero'
const Header = () => {
   
    return (
        <div className="header">
            <nav className="navbar navbar-expand-lg py-1">
                <div className="container-fluid mx-xl-5 mx-lg-4">
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <i className="fa-solid fa-bars text-white"></i>
                    </button>
                    <Link className="navbar-brand ms-xxl-5" to='/'>
                        <img loading='lazy' src="https://majestic-tanuki-4639fa.netlify.app/images/HeaderLogo.png" alt="err" />
                    </Link>
                    <button className="btn downloadbtn" type="button">
                        <i className="fa-solid fa-download"></i>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                            <li className="nav-item mx-xl-3 mx-lg-1">
                                <ScrollLink to="about-section" smooth={true} duration={500} className="nav-link" onClick={() => document.getElementById("navbarSupportedContent").classList.remove("show")}>Haqqında</ScrollLink>
                            </li>
                            <li className="nav-item mx-xl-3 mx-lg-1">
                                <ScrollLink to="properties-section" smooth={true} duration={500} className="nav-link" onClick={() => document.getElementById("navbarSupportedContent").classList.remove("show")}>Xüsusiyyətlər</ScrollLink>
                            </li>
                            <li className="nav-item mx-xl-3 mx-lg-1">
                                <ScrollLink to="faq-section" smooth={true} duration={500} className="nav-link" onClick={() => document.getElementById("navbarSupportedContent").classList.remove("show")}>FAQ</ScrollLink>
                            </li>
                            <li className="nav-item mx-xl-3 mx-lg-1">
                                <ScrollLink to="contact-section" smooth={true} duration={500} className="nav-link" onClick={() => document.getElementById("navbarSupportedContent").classList.remove("show")}>Əlaqə</ScrollLink>
                            </li>
                        </ul>
                        <button type='button' className='emekdas-btn btn my-auto py-2 ms-3' data-bs-toggle="modal" data-bs-target="#EmekdasModal">
                            <i className="fa-solid fa-phone me-3"></i>Əməkdaşlıq üçün əlaqə
                        </button>
                        <EmekdasBtnModal />
                        <button className="terefdas-btn btn ms-lg-3 py-2 mt-2 mt-lg-0 me-xxl-5" type="button" data-bs-toggle="modal" data-bs-target="#TerefdasModal">
                            Tərəfdaş Məkanlar
                        </button>
                        <TerefdasModal />
                    </div>
                </div>
            </nav>
            <div className="container button-box gap-3 col-md-12 col-sm-12 mx-auto py-3">
                <button className="terefdas-btn btn py-2 col-6" type="button" data-bs-toggle="modal" data-bs-target="#TerefdasModalHero" >Tərəfdaş Məkanlar</button>
                <button type='button' className='emekdas-btn btn py-2 col-6' data-bs-toggle="modal" data-bs-target="#EmekdasModalHero"><i className="fa-solid fa-phone me-3"></i>Əməkdaşlıq üçün əlaqə</button>
              </div>
                <EmekdasModalHero />
                <TerefdasModalHero />
        </div>
    );
};

export default Header;

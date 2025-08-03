import React from 'react'
import { Link as ScrollLink } from "react-scroll";
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <div className="footer" >
  <div className="container">
    <footer className="row row-cols-1 row-cols-sm-2 row-cols-md-5 py-5 mx-auto px-3">
      <div className="col-md-3 mb-3">
        <a href="/" className="d-flex align-items-center mb-2 link-body-emphasis text-decoration-none ">
          <img src="https://majestic-tanuki-4639fa.netlify.app/images/HeaderLogo.png"  alt="err" loading="lazy"/>
        </a>
        <p>Qapını açan fürsətlər! Rahat və sürətli istifadə ilə endirimlərdən faydalanın.</p>
        <p><i className="fa-solid fa-phone me-2"></i>+994 (50) 674 26 49</p>
        <p><i className="fa-regular fa-envelope me-2 fs-5"></i>info@qravan.az</p>
        <div className="icons nav-item mb-2">
            <a href="#" className="p-0 "><i className="fa-brands fa-instagram"></i></a>
            <a href="#" className="p-0 mx-2"><i className="fa-brands fa-linkedin"></i></a>
            <a href="#" className="p-0 "><i className="fa-brands fa-whatsapp"></i></a>
            <a href="#" className="p-0 mx-2"><i className="fa-brands fa-telegram"></i></a>
          </div>
      </div>
      <div className="col-xl-2 mt-3 ms-auto">
        <h4 >Sizin üçün</h4>
        <ul className="nav flex-column">
          <li className="nav-item mb-1 mb-sm-2"><ScrollLink smooth={true} duration={500} to="properties-section" className="nav-link ps-0 p-0">Xüsusiyyətlər</ScrollLink></li>
          <li className="nav-item mb-1 mb-sm-2"><ScrollLink to="about-section" smooth={true} duration={500} className="nav-link ps-0 p-0">Haqqında</ScrollLink></li>
          <li className="nav-item mb-1 mb-sm-2"><Link to="/komanda" className="nav-link ps-0 p-0">Komanda</Link></li>
        </ul>
      </div>
      <div className=" col-md-3 col-xl-2 mt-3 ">
        <h4>Kömək & Dəstək</h4>
        <ul className="nav flex-column">
          <li className="nav-item mb-1 mb-sm-2"><ScrollLink to="faq-section" className="nav-link p-0 ">FAQs</ScrollLink></li>
          <li className="nav-item mb-1 mb-sm-2"><ScrollLink to="contact-section" smooth={true} duration={500} className="nav-link p-0 ">Bizimlə əlaqə</ScrollLink></li>
          <li className="nav-item mb-1 mb-sm-2"><Link to="/sərtlərvəqaydalar" className="nav-link p-0 ">Şərtlər və Qaydalar</Link></li>
        </ul>
      </div>
      <div className="col-md-3 col-xl-2 mt-3 ">
        <h4>Mənbələr</h4>
        <ul className="nav flex-column">
          <li className="nav-item mb-1 mb-sm-2"><Link to="/təlimatlarvəresurslar" className="nav-link p-0 ">Təlimatlar və Resurslar</Link></li>
          <li className="nav-item mb-1 mb-sm-2"><Link to={`/mekan/BütünMəkanlar`} className="nav-link p-0 ">Tərəfdaşlar</Link></li>
          <li className="nav-item mb-1 mb-sm-2"><Link to="/alətlərvəendirimlər" className="nav-link p-0 ">Alətlər və Endirimlər</Link></li>
        </ul>
      </div>
    </footer>
      <h6 className="text-end pb-4 mb-0 me-5">© 2025 QRavan. Bütün hüquqları qorunur.</h6>
  </div>
</div>

  )
}

export default Footer
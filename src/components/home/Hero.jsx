import React from 'react'
const Hero = () => {
  return (
    <>
      <div className="hero pb-3 pb-sm-4 pb-md-5">
        <div className="container col-lg-12 col-xl-11 col-xxl-10 px-xl-4 py-lg-4" id='about-section'>
          <div className="row flex-lg-row align-items-center g-xl-5 pb-3 pb-sm-4 pb-md-5 pt-4">
            <div className="col-12 col-sm-12 col-lg-6" data-aos="fade-up">
              <img src="https://mellifluous-tapioca-80d0c1.netlify.app/images/IPhone_15.png" className="mx-auto img-fluid iphone" alt="Bootstrap Themes" width={700} height={500} loading="lazy" />
            </div>
            <div className="col-12 col-sm-12 col-lg-6">
              <video loop autoPlay muted controls data-aos="fade-up">
                <source src="https://mellifluous-tapioca-80d0c1.netlify.app/images/video.webm" type="video/webm" />
              </video>
              <div className="program-links d-flex justify-content-center align-items-center gap-4 " data-aos="fade-up">
                <div className="google-play">
                  <img src="https://mellifluous-tapioca-80d0c1.netlify.app/images/googleplay.png" alt="icon" loading="lazy" />
                  <p className='my-auto'>Google Play</p>
                </div>
                <div className="app-store">
                  <img src="https://mellifluous-tapioca-80d0c1.netlify.app/images/appstore.png" alt="icon" loading="lazy" className='mb-1' />
                  <p className='my-auto'>App Store</p>
                </div>
                <div className="download flex-grow-1">
                  <button className="btn w-100 py-2" type="button ">Tətbiqi əldə edin <i className="fa-solid fa-download ms-1"></i></button>
                </div>
              </div>
            </div>
          </div>
          <div className="row question-box my-1 my-sm-2 my-md-3 my-lg-5 p-3">
            <div className="small-box col-lg-4 col-md-12 col-sm-12 p-3 p-lg-4 " data-aos="fade-up">
              <h2>Necə işləyir?</h2>
              <p>
                Plan seçin – Sizə uyğun endirim paketini aktivləşdirin. <br />
                QR kodu skan edin – Gündəlik QR yaratmaqla endirim əldə edin. <br />
                Bonuslar qazanın – Xüsusi bonuslarla endirimləri pulsuz alın!
              </p>
            </div>
            <div className="main-box col-lg-4 col-md-12 col-sm-12 p-3 p-lg-4 " data-aos="fade-up">
              <h2>QRavan nədir?</h2>
              <p>
                QR kod yaradaraq endirim əldə edə biləciyiniz tətbiq! Bu sistem mürəkkəb prosedurlar olmadan sürətli və rahat şəkildə fəaliyyət göstərir.
              </p>
            </div>
            <div className="small-box col-lg-4 col-md-12 col-sm-12 p-3 p-lg-4 " data-aos="fade-up">
              <h2>Niyə QRavan?</h2>
              <p>
                Hər gün yeni fürsətlər – Müxtəlif məkanlarda endirimlər sizi gözləyir. <br />
                Sadə və sürətli istifadə – QR kod yaradaraq dərhal endiriminizi aktivləşdirin. <br />
                Bütün tərəfdaş məkanlarda keçərlidir – Mağazalar, restoranlar və daha çoxu!
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Hero
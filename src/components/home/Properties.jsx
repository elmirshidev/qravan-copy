import React from 'react'

const Properties = () => {
    return (
        <div className="properties py-1 py-sm-3 py-md-5" id='properties-section'>
                    <div className="container px-4 px-md-5 py-lg-4 my-md-3 my-lg-4 my-xl-5">
                            <div className="row g-4 flex-lg-row-reverse align-items-center">
                                <div className="col-10 col-sm-8 col-lg-4 col-xl-5 mx-auto">
                                    <img data-aos="fade-up" src="https://mellifluous-tapioca-80d0c1.netlify.app/images/CardImage.png" className="d-block mx-auto img-fluid" alt="Bootstrap Themes" width={700} height={500} loading="lazy" />
                                </div>
                                <div className="col-lg-8 col-xl-7 mt-4 mt-lg-0">
                                    <h1 data-aos="fade-up"><span>QR</span>avan ilə ödənişləriniz tam təhlükəsizdir!</h1>
                                    <p data-aos="fade-up">İstifadəçilər üçün fərqli plan seçimləri mövcuddur. İstədiyiniz plana keçid edərək hər ay endirimlərdən və bonuslardan yararlanın.</p>
                                    <hr className='mt-4 mt-xl-5'/>
                                    <div data-aos="fade-up" className='ssl-box mt-md-3 mt-lg-4 mt-xl-5 mb-1 position-relative'><img src="https://mellifluous-tapioca-80d0c1.netlify.app/images/sslback.png" alt="err" loading="lazy"/><h2>SSL Şifrələmə ilə Qorunan Tranzaksiyalar</h2></div>
                                    <p data-aos="fade-up" >Bütün ödənişlər müasir SSL şifrələmə texnologiyası ilə həyata keçirilir, bu da məlumatlarınızın üçüncü şəxslər tərəfindən əldə olunmasının qarşısını alır.</p>
                                    <div data-aos="fade-up" className="secure-box mb-1 position-relative"><img src="https://mellifluous-tapioca-80d0c1.netlify.app/images/secure.png" alt="err" loading="lazy"/><h2 className='mt-3 mb-1'>3D Secure Texnologiyası ilə Ödənişlər</h2></div>
                                    <p data-aos="fade-up">3D Secure texnologiyası sayəsində kart ödənişləriniz təsdiqləmə mərhələsindən keçərək maksimum təhlükəsizliklə təmin olunur.</p>
                                </div>
                            </div>
                    </div>
                </div>
    )
}

export default Properties
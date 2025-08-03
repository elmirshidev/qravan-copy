import React from 'react'

const FAQ = () => {
    return (
        <>
            <div className="faq py-5 py-lg-4 py-xl-5">
            <div className="container px-4 px-sm-3 px-lg-4 px-xl-5 py-lg-5" id='faq-section'>
                <h6 className='mb-1'>FAQs</h6>
                <h1 className='pb-0 pb-md-1 pb-lg-3'>Tez-tez verilən suallar</h1>
                <ul className="list-unstyled ps-1 pb-lg-5 mb-lg-5 mt-4 pe-2 pe-lg-5">
                    <li className="question pb-3 py-2">
                        <button data-aos="fade-up" className="col-12 col-sm-12 col-md-12 d-inline-flex justify-content-between align-items-center border-0 collapsed ps-0 text-start" data-bs-toggle="collapse" data-bs-target="#home-collapse" aria-expanded="true">
                        QR kodu necə istifadə edə bilərəm?<i className="fa-solid fa-angle-down"></i>
                        </button>
                        <div className="collapse" id="home-collapse">
                            <ul className="btn-toggle-nav list-unstyled pb-1 small ">
                                <li className='pt-2'>Tətbiqi açın və hesabınıza daxil olun. Sizə uyğun planı aktivləşdirin. Tərəfdaş məkanlara daxil olaraq QR yaradın və kassirə doğru göstərin. Kassir QR skan etməklə endiriminiz avtomatik tətbiq olunacaq və siz anında faydalanacaqsınız!</li>
                            </ul>
                        </div>
                    </li>
                    <li className="question pb-3 py-2 pt-3">
                        <button data-aos="fade-up" className="col-12 col-sm-12 col-md-12 d-inline-flex justify-content-between align-items-center border-0 collapsed ps-0 text-start" data-bs-toggle="collapse" data-bs-target="#dashboard-collapse" aria-expanded="false">
                        QR kod ilə endirimlər hansı məkanlarda keçərlidir?<i className="fa-solid fa-angle-down"></i>
                        </button>
                        <div className="collapse " id="dashboard-collapse">
                            <ul className="btn-toggle-nav list-unstyled pb-1 small">
                                <li className='pt-2'>Endirimlər tərəfdaş mağazalarımızda keçərlidir. Tam siyahı üçün veb saytımıza baxın. Amma biz sizin bütün sevimli məkanlarınızla tərəfdaş olmağa çalışacağıq)</li>
                            </ul>
                        </div>
                    </li>
                    <li data-aos="fade-up" className="py-2 pt-3 question pb-3 ">
                        <button className=" col-12 col-sm-12 col-md-12 d-inline-flex justify-content-between align-items-center border-0 collapsed ps-0 text-start" data-bs-toggle="collapse" data-bs-target="#orders-collapse" aria-expanded="false">
                        Endirimlər hər zaman keçərlidir?<i className="fa-solid fa-angle-down"></i>
                        </button>
                        <div className="collapse " id="orders-collapse">
                            <ul className="col-12 col-sm-12 col-md-12 list-unstyled pb-1 small">
                                <li className='pt-2'>Bəli, planı aldığınız zaman və əlavə bonusları topladığınız təqdirdə hər zaman keçərlidir.</li>
                            </ul>
                        </div>
                    </li>
                    <li data-aos="fade-up" className="py-2 pt-3 pb-3 ">
                        <button  className=" col-12 col-sm-12 col-md-12 d-inline-flex justify-content-between align-items-center rounded border-0 collapsed ps-0 text-start" data-bs-toggle="collapse" data-bs-target="#account-collapse" aria-expanded="false">
                        QR kodu başqa biri istifadə edə bilərmi?<i className="fa-solid fa-angle-down"></i>
                        </button>
                        <div className="collapse " id="account-collapse">
                            <ul className="btn-toggle-nav list-unstyled pb-1 small">
                                <li className='pt-2'>Xeyr, QR kodlar şəxsi istifadə üçündür və hər kəsə unikal təqdim olunur.</li>
                            </ul>
                        </div>
                    </li>
                </ul>
            </div>
            </div>
        </>
    )
}

export default FAQ
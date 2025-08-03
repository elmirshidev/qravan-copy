import React from 'react'

const Features = () => {
    return (
        <div className="features my-1 my-sm-4 my-md-5 py-4" id='properties-section'>
            <div className="container px-4 px-lg-4 px-xl-5">
                <div className="row g-4">
                    <div className="col-12 col-sm-12 col-md-12">
                        <h5>İş Prosesi</h5>
                    </div>
                    <div className="row flex-lg-row-reverse align-items-center">
                        <div data-aos="fade-up" className="col-10 col-sm-8 col-lg-5 ">
                            <img src="https://mellifluous-tapioca-80d0c1.netlify.app/images/featureimage.png" className="d-block mx-lg-auto img-fluid" alt="Bootstrap Themes" width={700} height={500} loading="lazy" />
                        </div>
                        <div className="col-lg-7 mt-0">
                            <h1>Xidmətimiz Necə Çalışır</h1>
                            <div className="row mt-4 mt-lg-4 g-sm-3 g-md-4">
                                <div className="col-lg-6 col-md-6 col-sm-12">
                                    <div data-aos="fade-up" className="feature-card d-flex align-items-start">
                                        <span className='first-circle rounded-circle me-4'>01</span>
                                        <div>
                                            <h3 className="mb-0">Təhlil</h3>
                                            <p data-aos="fade-up">Biznes ehtiyaclarını və bazar şərtlərini dəyərləndirərək ən uyğun həlləri müəyyən edirik.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-6 col-md-6 col-sm-12 ps-lg-5">
                                    <div data-aos="fade-up" className="feature-card d-flex align-items-start">
                                        <span className='rounded-circle me-4'>03</span>
                                        <div>
                                            <h3 className="mb-0">Performans</h3>
                                            <p data-aos="fade-up">Tətbiq olunan strategiyaların nəticələrini izləyir və optimallaşdırırıq.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-6 col-md-6 col-sm-12">
                                    <div data-aos="fade-up" className="feature-card d-flex align-items-start">
                                        <span className='rounded-circle me-4'>02</span>
                                        <div>
                                            <h3 className="mb-0">Strategiya</h3>
                                            <p data-aos="fade-up">Məqsədlərinizə uyğun effektiv strategiyalar hazırlayır və inkişaf planı qururuq.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-6 col-md-6 col-sm-12 ps-lg-5">
                                    <div data-aos="fade-up" className="feature-card d-flex align-items-start">
                                        <span className='rounded-circle me-4'>04</span>
                                        <div>
                                            <h3 className="mb-0">Təkmilləşdirmə</h3>
                                            <p data-aos="fade-up">Gələcək uğurlar üçün davamlı olaraq yeniliklər və inkişaflar edirik.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>

    )
}

export default Features
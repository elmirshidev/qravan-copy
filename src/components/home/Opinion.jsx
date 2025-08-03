import React from 'react'
const Opinion = () => {
    return (
        <div className="opinion container py-0 py-md-5 px-2 px-md-5">
            <div className="mt-5 d-flex flex-column justify-content-center align-items-center">
                <div data-aos="fade-up" className="title-box">
                <h1 >İnsanlar nə deyir ?! </h1>
                <p className='px-5'>Bəzi müştərilərimiz QRavan haqqında öz fikirlərini sizlərlə bölüşürlər</p>
                </div>
            </div>
            <div className="row gx-4 gy-0 gy-md-4 py-0 py-sm-2 py-lg-3 py-xl-5 mx-auto my-2">
                <div  className="col-lg-4 col-md-12 col-sm-12">
                    <div data-aos="fade-up" className="contact-card p-4">
                        <div className="d-flex">
                            <img src="https://mellifluous-tapioca-80d0c1.netlify.app/images/MaskGroup.png" alt="err" loading='lazy'/>
                            <div className="card-text ms-3 my-auto">
                                <h6 className='mb-0'>Aytac M.</h6>
                                <span>Müştəri</span>
                            </div>
                        </div>
                        <p className='mt-3'>QRavan sayəsində hər gün sevdiyim kafedə endirim əldə edirəm! Həm sürətli, həm də çox rahatdır. Bonuslarla bəzən endirimləri tamamilə pulsuz alıram!</p>
                    </div>
                </div>
                <div className="col-lg-4 col-md-12 col-sm-12">
                    <div data-aos="fade-up" className="contact-card p-4">
                        <div className="d-flex">
                            <img src="https://mellifluous-tapioca-80d0c1.netlify.app/images/MaskGroup1.png" alt="err" loading='lazy'/>
                            <div className="card-text ms-3 my-auto">
                                <h6 className='mb-0'>Orxan R.</h6>
                                <span>Müştəri</span>
                            </div>
                        </div>
                        <p className='mt-3'>Əvvəllər belə bir sistemin bu qədər effektiv ola biləcəyini düşünməzdim. Sadəcə QR kodu yaradırsan və endirimin hazırdır. Hər kəsə tövsiyə edirəm!</p>
                    </div>
                </div>
                <div className="col-lg-4 col-md-12 col-sm-12">
                    <div data-aos="fade-up" className="third-card contact-card p-4">
                        <div className="d-flex">
                            <img src="https://mellifluous-tapioca-80d0c1.netlify.app/images/MaskGroup2.png" alt="err" loading='lazy'/>
                            <div className="card-text ms-3 my-auto">
                                <h6 className='mb-0'>Nihat T.</h6>
                                <span>Müştəri</span>
                            </div>
                        </div>
                        <p className='mt-3 px-1'>Tətbiqin interfeysi çox sadə və istifadəsi rahatdır. Gündəlik QR generate etməklə bonuslar toplamaq həqiqətən motivasiya edir. Çox faydalı bir tətbiqdir!</p>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Opinion
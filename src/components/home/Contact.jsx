import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    phone: '',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
    setErrors({ ...errors, [id]: '' }); // mesajı təmizlə
  };

  const handleSubmit = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Ad tələb olunur";
    if (!formData.surname.trim()) newErrors.surname = "Soyad tələb olunur";
    if (!formData.phone.trim()) newErrors.phone = "Telefon nömrəsi tələb olunur";
    if (!formData.email.trim()) newErrors.email = "E-mail tələb olunur";
    if (!formData.message.trim()) newErrors.message = "Mesaj tələb olunur";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      console.log("Form data:", formData);
      setFormData({
        name: '',
        surname: '',
        phone: '',
        email: '',
        message: '',
      });
      setErrors({});
    }
  };

  return (
    <div className='contact' id='contact-section'>
      <div className="container px-4  px-md-5 pb-5">
        <div className="row flex-lg-row-reverse align-items-center g-5">
          <div className="col-10 col-sm-8 col-lg-6 mx-auto">
            <img data-aos="fade-up" src="https://mellifluous-tapioca-80d0c1.netlify.app/images/qravanlogo.png" className="d-block mx-auto img-fluid rounded-5" alt="Qravan Logo" width={500} height={500} loading="lazy" />
          </div>
          <div className="col-lg-6">
            <h1 data-aos="fade-up" className="mb-3">Əlaqə</h1>
            <form data-aos="fade-up" noValidate>
              <div className="fullname-input">
                <div className="col-6 col-lg-12 mb-1 mb-sm-2 mb-md-3">
                  <label htmlFor="name" className="form-label">Ad:</label>
                  <input type="text" className="form-control" id="name" value={formData.name} onChange={handleChange} />
                  {errors.name && <small className="text-danger"><i className="fa-solid fa-circle-exclamation me-1"></i>{errors.name}</small>}
                </div>
                <div className="col-6 col-lg-12 mb-1 mb-sm-2 mb-md-3">
                  <label htmlFor="surname" className="form-label">Soyad:</label>
                  <input type="text" className="form-control" id="surname" value={formData.surname} onChange={handleChange} />
                  {errors.surname && <small className="text-danger"><i className="fa-solid fa-circle-exclamation me-1"></i>{errors.surname}</small>}
                </div>
              </div>
              <div className="mb-1 mb-sm-2 mb-md-3">
                <label htmlFor="phone" className="form-label">Telefon nömrəsi:</label>
                <input type="text" className="form-control" id="phone" value={formData.phone} onChange={handleChange} />
                {errors.phone && <small className="text-danger"><i className="fa-solid fa-circle-exclamation me-1"></i>{errors.phone}</small>}
              </div>
              <div className="mb-1 mb-sm-2 mb-md-3">
                <label htmlFor="email" className="form-label">E-mail:</label>
                <input type="email" className="form-control" id="email" value={formData.email} onChange={handleChange} />
                {errors.email && <small className="text-danger"><i className="fa-solid fa-circle-exclamation me-1"></i>{errors.email}</small>}
              </div>
              <div className="mb-1 mb-sm-2 mb-md-3">
                <label htmlFor="message" className="form-label">Mesaj:</label>
                <textarea className="form-control" id="message" rows="4" value={formData.message} onChange={handleChange}></textarea>
                {errors.message && <small className="text-danger"><i className="fa-solid fa-circle-exclamation me-1"></i>{errors.message}</small>}
              </div>
              <button data-aos="fade-up" type="button" onClick={handleSubmit} className="btn col-12 rounded-pill mt-3">Göndər</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

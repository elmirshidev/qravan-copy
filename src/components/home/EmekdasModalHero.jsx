import React, { useState, useEffect } from 'react'

const EmekdasModalHero = () => {
  const [selectedOption, setSelectedOption] = useState("Seçim edin...");
    const [showOtherInput, setShowOtherInput] = useState(false);
    const [otherCategory, setOtherCategory] = useState('');
  
    const [formData, setFormData] = useState({
      name: '',
      surname: '',
      phone: '',
      email: ''
    });
  
    const [errors, setErrors] = useState({});
  
    const handleSelect = (option) => {
      setSelectedOption(option);
      setShowOtherInput(option === "Digər");
      setErrors((prev) => ({ ...prev, category: '' }));
    };
  
    const dropdown = document.getElementById("customSelect");
    if (dropdown) {
      const dropdownInstance = bootstrap.Dropdown.getInstance(dropdown);
      if (dropdownInstance) dropdownInstance.hide();
    }
  
    const handleChange = (e) => {
      setFormData({ ...formData, [e.target.id]: e.target.value });
      setErrors({ ...errors, [e.target.id]: '' });
    };
  
    const handleOtherInputChange = (e) => {
      setOtherCategory(e.target.value);
    };
  
    const validateForm = () => {
      const newErrors = {};
      if (!formData.name.trim()) newErrors.name = "Ad tələb olunandır";
      if (!formData.surname.trim()) newErrors.surname = "Soyad tələb olunandır";
      if (!formData.phone.trim()) newErrors.phone = "Nömrə tələb olunandır";
      if (!formData.email.trim()) newErrors.email = "Email tələb olunandır";
  
      if (selectedOption === "Seçim edin...") {
        newErrors.category = "Kateqoriya seçin";
      }
  
      if (selectedOption === "Digər" && !otherCategory.trim()) {
        newErrors.otherCategory = "Kateqoriyanı daxil edin";
      }
      return newErrors;
    };
  
  
    const handleSubmit = () => {
      const validationErrors = validateForm();
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
      } else {
        console.log("Form submitted", {
          ...formData,
          category: selectedOption === "Digər" ? otherCategory : selectedOption
        });
      }
    };
  
    useEffect(() => {
      return () => {
        const backdrop = document.querySelector('.modal-backdrop');
        if (backdrop) backdrop.remove();
        document.body.classList.remove('modal-open');
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
      };
    }, []);
  return (
    <div className="emekdasmodal modal fade" id="EmekdasModalHero" tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content p-2">
          <div className="modal-header border-bottom-0 pb-0">
            <div>
              <h1 className="modal-title" id="exampleModalLabel">Əməkdaşlıq üçün əlaqə</h1>
              <p className='mt-2 mb-0'>Əməkdaşlığımız üçün zəhmət olmasa müəyyən olunmuş xanaları doldurun</p>
            </div>
            <button type="button" className="btn-close mb-5" data-bs-dismiss="modal" aria-label="Close" />
          </div>
          <div className="modal-body">
            <div>
              {/* Ad */}
              <div className="mb-3">
                <label htmlFor="name" className="form-label">Ad:</label>
                <input
                  type="text"
                  className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                />
                {errors.name && <small className="text-danger"><i className="fa-solid fa-circle-exclamation me-1"></i>{errors.name}</small>}
              </div>

              {/* Soyad */}
              <div className="mb-3">
                <label htmlFor="surname" className="form-label">Soyad:</label>
                <input
                  type="text"
                  className={`form-control ${errors.surname ? 'is-invalid' : ''}`}
                  id="surname"
                  value={formData.surname}
                  onChange={handleChange}
                />
                {errors.surname && <small className="text-danger"><i className="fa-solid fa-circle-exclamation me-1"></i>{errors.surname}</small>}
              </div>

              {/* Nömrə */}
              <div className="mb-3">
                <label htmlFor="phone" className="form-label">Nömrə:</label>
                <input
                  type="number"
                  className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                  id="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
                {errors.phone && <small className="text-danger"><i className="fa-solid fa-circle-exclamation me-1"></i>{errors.phone}</small>}
              </div>

              {/* Email */}
              <div className="mb-3">
                <label htmlFor="email" className="form-label">E-mail:</label>
                <input
                  type="email"
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && <small className="text-danger"><i className="fa-solid fa-circle-exclamation me-1"></i>{errors.email}</small>}
              </div>

              {/* Kateqoriya */}
              <div className="mb-3">
                <div className="dropdown">
                  <label htmlFor="customSelect" className="form-label">Kateqoriya:</label>
                  <button
                    className={`btn form-select custom-select-button ${errors.category ? 'border border-danger' : ''}`}
                    type="button"
                    id="customSelect"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    {selectedOption}
                  </button>
                  <ul className="dropdown-menu w-100" aria-labelledby="customSelect">
                    <li><button className="dropdown-item" onClick={() => handleSelect("Restoran")}>Restoran</button></li>
                    <li><button className="dropdown-item" onClick={() => handleSelect("CoffeeShop")}>CoffeeShop</button></li>
                    <li><button className="dropdown-item" onClick={() => handleSelect("Digər")}>Digər</button></li>
                  </ul>
                </div>
                {errors.category && (
                  <small className="text-danger">
                    <i className="fa-solid fa-circle-exclamation me-1"></i>{errors.category}
                  </small>
                )}
                {showOtherInput && (
                  <div className="mt-3">
                    <label htmlFor="otherCategoryInput" className="form-label">Digər:</label>
                    <input
                      type="text"
                      className={`form-control ${errors.otherCategory ? "is-invalid" : ""}`}
                      id="otherCategoryInput"
                      placeholder="Yeni kateqoriya daxil edin..."
                      value={otherCategory}
                      onChange={handleOtherInputChange}
                    />
                    {errors.otherCategory && (
                      <small className="text-danger">
                        <i className="fa-solid fa-circle-exclamation me-1"></i>{errors.otherCategory}
                      </small>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="modal-footer border-top-0">
            <button type="button" className="btn col-12" onClick={handleSubmit}>Göndər</button>
          </div>
        </div>
      </div>
    </div>

  )
}

export default EmekdasModalHero
import { useState, useEffect } from 'react';

export default function UserModal({ isOpen, onClose, onSubmit, editUser, loading }) {
  const [formData, setFormData] = useState({
    name: '',
    mobile_number: '',
    address: '',
    email_id: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editUser) {
      setFormData({
        name: editUser.name || '',
        mobile_number: editUser.mobile_number || '',
        address: editUser.address || '',
        email_id: editUser.email_id || '',
      });
    } else {
      setFormData({ name: '', mobile_number: '', address: '', email_id: '' });
    }
    setErrors({});
  }, [editUser, isOpen]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.mobile_number.trim()) newErrors.mobile_number = 'Mobile number is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.email_id.trim()) {
      newErrors.email_id = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email_id)) {
      newErrors.email_id = 'Enter a valid email address';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit(formData);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">
            {editUser ? 'Edit User Information' : 'Add User Information'}
          </h2>
          <button onClick={onClose} className="modal-close">&times;</button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {/* Name */}
          <div className="form-group">
            <label className="form-label">
              Name <span className="required">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter full name"
              className={`form-input ${errors.name ? 'input-error' : ''}`}
            />
            {errors.name && <p className="error-msg">{errors.name}</p>}
          </div>

          {/* Mobile Number */}
          <div className="form-group">
            <label className="form-label">
              Mobile Number <span className="required">*</span>
            </label>
            <input
              type="text"
              name="mobile_number"
              value={formData.mobile_number}
              onChange={handleChange}
              placeholder="Enter mobile number"
              className={`form-input ${errors.mobile_number ? 'input-error' : ''}`}
            />
            {errors.mobile_number && <p className="error-msg">{errors.mobile_number}</p>}
          </div>

          {/* Address */}
          <div className="form-group">
            <label className="form-label">
              Address <span className="required">*</span>
            </label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter address"
              rows="3"
              className={`form-input form-textarea ${errors.address ? 'input-error' : ''}`}
            />
            {errors.address && <p className="error-msg">{errors.address}</p>}
          </div>

          {/* Email ID */}
          <div className="form-group form-group-last">
            <label className="form-label">
              Email ID <span className="required">*</span>
            </label>
            <input
              type="email"
              name="email_id"
              value={formData.email_id}
              onChange={handleChange}
              placeholder="Enter email address"
              className={`form-input ${errors.email_id ? 'input-error' : ''}`}
            />
            {errors.email_id && <p className="error-msg">{errors.email_id}</p>}
          </div>

          {/* Buttons */}
          <div className="modal-actions">
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Saving...' : editUser ? 'Update' : 'Add'}
            </button>
            <button type="button" onClick={onClose} disabled={loading} className="btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
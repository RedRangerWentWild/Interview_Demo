import { useEffect, useState } from 'react';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function PartnerForm({ selectedType, lockedType }) {
  const initialType = lockedType || selectedType || 'Individual Volunteer';
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    type: initialType,
    organization: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (selectedType && !lockedType) {
      setFormData((prev) => ({ ...prev, type: selectedType }));
    }
  }, [selectedType, lockedType]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');
    try {
      const res = await fetch(`${API_URL}/api/submissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Something went wrong. Please try again.');
      }
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.message);
    }
  };

  if (status === 'success') {
    return (
      <section className="partner-form-section">
        <div className="wrap">
          <div className="form-success">
            <div className="form-success__title">Thank you, {formData.name.split(' ')[0]}.</div>
            <div className="form-success__sub">
              We've received your {formData.type.toLowerCase()} request and will reach out within 3–5 working days.
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="partner-form-section">
      <div className="wrap">
        <h2 className="partner-form-section__heading">Tell us how you'd like to contribute</h2>
        <p className="partner-form-section__sub">
          Fill this in once — no email threads, no waiting on a reply to know we've received it.
        </p>

        <form className="partner-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="name">Full name</label>
            <input id="name" name="name" value={formData.name} onChange={handleChange} required />
          </div>

          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>

          <div className="form-field">
            <label htmlFor="phone">Phone (optional)</label>
            <input id="phone" name="phone" value={formData.phone} onChange={handleChange} />
          </div>

          {lockedType ? (
            <input type="hidden" name="type" value={formData.type} />
          ) : (
            <div className="form-field">
              <label htmlFor="type">I want to</label>
              <select id="type" name="type" value={formData.type} onChange={handleChange}>
                <option>Individual Volunteer</option>
                <option>Corporate Partner</option>
                <option>NGO Empanelment</option>
              </select>
            </div>
          )}

          {formData.type !== 'Individual Volunteer' && (
            <div className="form-field form-field--full">
              <label htmlFor="organization">Organisation name</label>
              <input id="organization" name="organization" value={formData.organization} onChange={handleChange} />
            </div>
          )}

          <div className="form-field form-field--full">
            <label htmlFor="message">Message (optional)</label>
            <textarea id="message" name="message" value={formData.message} onChange={handleChange} />
          </div>

          {status === 'error' && <div className="partner-form__error">{errorMsg}</div>}

          <button className="partner-form__submit" type="submit" disabled={status === 'submitting'}>
            {status === 'submitting' ? 'Sending…' : 'Submit'}
          </button>
        </form>
      </div>
    </section>
  );
}

export default PartnerForm;

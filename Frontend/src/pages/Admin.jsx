import { useEffect, useState } from 'react';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function Admin() {
  const [submissions, setSubmissions] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        const res = await fetch(`${API_URL}/api/submissions`);
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.error || 'Failed to load submissions.');
        }
        setSubmissions(data.data);
        setStatus('success');
      } catch (err) {
        setErrorMsg(err.message);
        setStatus('error');
      }
    };
    fetchSubmissions();
  }, []);

  const formatDate = (iso) =>
    new Date(iso).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

  return (
    <section className="admin">
      <div className="wrap">
        <h1 className="admin__heading">Submissions</h1>
        <p className="admin__sub">
          {status === 'success' && `${submissions.length} total`}
        </p>

        {status === 'loading' && <p className="admin__state">Loading…</p>}
        {status === 'error' && <p className="admin__state admin__state--error">{errorMsg}</p>}

        {status === 'success' && submissions.length === 0 && (
          <p className="admin__state">No submissions yet.</p>
        )}

        {status === 'success' && submissions.length > 0 && (
          <div className="admin-table">
            <div className="admin-table__row admin-table__row--head">
              <span>Name</span>
              <span>Type</span>
              <span>Email</span>
              <span>Organisation</span>
              <span>Received</span>
            </div>
            {submissions.map((s) => (
              <div className="admin-table__row" key={s._id}>
                <span>{s.name}</span>
                <span>
                  <span className={`admin-tag admin-tag--${s.type.split(' ')[0].toLowerCase()}`}>
                    {s.type}
                  </span>
                </span>
                <span>{s.email}</span>
                <span>{s.organization || '—'}</span>
                <span>{formatDate(s.createdAt)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Admin;

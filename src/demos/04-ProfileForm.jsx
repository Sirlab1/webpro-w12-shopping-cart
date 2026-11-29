import { useState } from 'react';

export default function ProfileForm() {
  const [user, setUser] = useState({ name: '', email: '', bio: '' });

  // WRONG: user.name = 'Kim'; setUser(user);  (same object, no re-render)
  // CORRECT: the spread operator creates a NEW object
  const handleChange = (field, value) => {
    setUser((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div>
      <div className="w12-field">
        <label htmlFor="pf-name">Name</label>
        <input id="pf-name" type="text" value={user.name} onChange={(e) => handleChange('name', e.target.value)} />
      </div>
      <div className="w12-field">
        <label htmlFor="pf-email">Email</label>
        <input id="pf-email" type="email" value={user.email} onChange={(e) => handleChange('email', e.target.value)} />
      </div>
      <div className="w12-field">
        <label htmlFor="pf-bio">Bio</label>
        <textarea id="pf-bio" rows={3} value={user.bio} onChange={(e) => handleChange('bio', e.target.value)} />
      </div>

      <div className="w12-state" aria-label="State right now">
        <pre>{JSON.stringify(user, null, 2)}</pre>
      </div>
    </div>
  );
}

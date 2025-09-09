import React, { useState } from 'react';
import zxcvbn from 'zxcvbn';

export default function SecureLogin({ onLogin }) {
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [stage, setStage] = useState('login');
  const [role, setRole] = useState('Investor');
  const score = zxcvbn(pw || '').score;

  function submitLogin(e) {
    e.preventDefault();
    setStage('otp');
  }
  function submitOtp(e) {
    e.preventDefault();
    onLogin?.({ email, role });
  }

  return (
    <div style={{ padding: 12, maxWidth: 480 }}>
      <h3>Sign In</h3>
      {stage === 'login' ? (
        <form onSubmit={submitLogin} style={{ display: 'grid', gap: 8 }}>
          <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <div>
            <input placeholder="Password" type="password" value={pw} onChange={e=>setPw(e.target.value)} />
            <div style={{ height: 8, background: '#eee', marginTop: 6 }}>
              <div style={{ height: '100%', width: `${(score/4)*100}%`, background: score < 2 ? '#f66' : score < 3 ? '#f7a' : '#6c6' }} />
            </div>
            <div style={{ fontSize: 12, color: '#666' }}>Password strength: {['Very Weak','Weak','Fair','Good','Strong'][score]}</div>
          </div>
          <select value={role} onChange={e=>setRole(e.target.value)}>
            <option>Investor</option>
            <option>Entrepreneur</option>
          </select>
          <button type="submit">Continue</button>
        </form>
      ) : (
        <form onSubmit={submitOtp} style={{ display: 'grid', gap: 8 }}>
          <div>Enter OTP (mock code: 123456)</div>
          <input placeholder="123456" />
          <button type="submit">Verify</button>
        </form>
      )}
    </div>
  );
}
import React, { useState } from 'react';

const AdminConfirm = ({ onConfirm }) => {
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // كلمة السر اللي انت بتختارها
    const correctPassword = '123admin';

    if (password === correctPassword) {
      onConfirm(); // استدعاء اللي هيخليه يروح للصفحة التانية
    } else {
      alert('كلمة السر غلط!');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ textAlign: 'center', marginTop: '100px' }}>
      <h2>Confirm You Are Admin</h2>
      <input
        type="password"
        placeholder="ادخل كلمة السر"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ padding: '10px', width: '200px' }}
      />
      <br /><br />
      <button type="submit" style={{ padding: '10px 20px' }}>دخول</button>
    </form>
  );
};

export default AdminConfirm;
'use client';
import { useState } from 'react';
import axios from 'axios';

export default function Deposit() {
  const [amount, setAmount] = useState('');

  const handleDeposit = async () => {
    const token = localStorage.getItem('token');
    if (!token) return alert('Login first');
    await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/wallet/deposit`, { amount }, { headers: { Authorization: `Bearer ${token}` } });
    alert('Deposit request submitted');
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Deposit Funds</h1>
      <input type="number" value={amount} onChange={e => setAmount(e.target.value)} className="border p-2 rounded mr-2" />
      <button onClick={handleDeposit} className="px-4 py-2 bg-blue-600 text-white rounded">Deposit</button>
    </div>
  );
}

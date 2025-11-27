'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Dashboard() {
  const [wallet, setWallet] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;
    axios.get(`${process.env.NEXT_PUBLIC_API_URL}/wallet`, { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setWallet(res.data)).catch(console.error);
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      <p>Balance: {wallet?.balance ?? 0}</p>
      <p>Pending: {wallet?.pending ?? 0}</p>
    </div>
  );
}

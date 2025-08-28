'use client';
import React, { useState } from 'react';
import { api } from '../lib/api';

export default function PaymentForm({ studentId, libraryId }: { studentId: string; libraryId: string }) {
  const [amount, setAmount] = useState(0);
  const [msg, setMsg] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api('/payments', { method: 'POST', body: JSON.stringify({ studentId, libraryId, amount }) });
      setMsg('Payment recorded. Next due: ' + new Date(res.nextDueDate).toLocaleDateString());
    } catch (err: any) {
      setMsg('Error: ' + err.message);
    }
  };

  return (
    <form onSubmit={submit} className="bg-white p-3 rounded shadow space-y-2">
      <input type="number" value={amount} onChange={e=>setAmount(Number(e.target.value))} className="p-2 border rounded" placeholder="Amount" required />
      <button className="px-4 py-2 bg-green-600 text-white rounded">Record Payment</button>
      {msg && <div className="text-sm mt-2">{msg}</div>}
    </form>
  );
}

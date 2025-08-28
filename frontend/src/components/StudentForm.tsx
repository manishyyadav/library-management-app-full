'use client';
import React, { useState } from 'react';
import { api } from '../lib/api';

export default function StudentForm({ libraryId }: { libraryId: string }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [shift, setShift] = useState<'morning'|'evening'|'fullDay'>('morning');
  const [seatNumber, setSeatNumber] = useState<number | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const body: any = { name, email, phone, shift, libraryId };
      if (seatNumber) body.seatNumber = seatNumber;
      const res = await api('/students', { method: 'POST', body: JSON.stringify(body) });
      setMsg('Student registered. Seat: ' + res.seatNumber);
    } catch (err: any) {
      setMsg('Error: ' + err.message);
    } finally { setLoading(false); }
  };

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded-2xl shadow space-y-2">
      <input className="w-full p-2 border rounded" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required />
      <input className="w-full p-2 border rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input className="w-full p-2 border rounded" placeholder="Phone" value={phone} onChange={e=>setPhone(e.target.value)} />

      <div className="flex gap-2">
        <select value={shift} onChange={e=>setShift(e.target.value as any)} className="p-2 border rounded">
          <option value="morning">Morning</option>
          <option value="evening">Evening</option>
          <option value="fullDay">Full Day</option>
        </select>
        <input type="number" value={seatNumber ?? ''} onChange={e=>setSeatNumber(Number(e.target.value) || undefined)} placeholder="Preferred seat (optional)" className="p-2 border rounded" />
      </div>

      <button className="px-4 py-2 bg-slate-900 text-white rounded" disabled={loading}>Register Student</button>
      {msg && <div className="text-sm mt-2">{msg}</div>}
    </form>
  );
}

'use client';
import React, { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import StudentForm from '../../components/StudentForm';
import PaymentForm from '../../components/PaymentForm';

export default function LibraryDashboard({ params }: any) {
  const libraryId = params?.id || (typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('id') : null);
  const [students, setStudents] = useState<any[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<any | null>(null);

  async function loadStudents() {
    if (!libraryId) return;
    const res = await api(`/students?libraryId=${libraryId}`);
    setStudents(res);
  }

  useEffect(() => { loadStudents(); }, [libraryId]);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">📚 Library Dashboard</h1>

      <div>
        <h2 className="text-lg font-semibold mb-2">Add Student</h2>
        {libraryId ? <StudentForm libraryId={libraryId} /> : <div className="text-sm text-gray-500">No library id provided in route.</div>}
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-2">Students</h2>
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Seat</th>
              <th className="p-2 border">Shift</th>
              <th className="p-2 border">Due Date</th>
              <th className="p-2 border">Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s._id}>
                <td className="p-2 border">{s.name}</td>
                <td className="p-2 border">{s.seatNumber}</td>
                <td className="p-2 border">{s.shift}</td>
                <td className="p-2 border">{new Date(s.feeDueDate).toLocaleDateString()}</td>
                <td className="p-2 border">
                  <button className="px-3 py-1 bg-green-600 text-white rounded" onClick={() => setSelectedStudent(s)}>Pay</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h2 className="text-lg font-bold mb-2">Record Payment - {selectedStudent.name}</h2>
            <PaymentForm studentId={selectedStudent._id} libraryId={libraryId} />
            <button onClick={() => setSelectedStudent(null)} className="mt-3 px-4 py-2 bg-gray-600 text-white rounded">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

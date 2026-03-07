'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface AcademicTerm {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'upcoming' | 'completed';
  enrolledStudents: number;
}

const initialTerms: AcademicTerm[] = [
  { id: 'T001', name: '1st Semester AY 2025-2026', startDate: '08/12/2025', endDate: '12/19/2025', status: 'active', enrolledStudents: 2340 },
  { id: 'T002', name: '2nd Semester AY 2025-2026', startDate: '01/12/2026', endDate: '05/22/2026', status: 'upcoming', enrolledStudents: 0 },
  { id: 'T003', name: '1st Semester AY 2024-2025', startDate: '08/14/2024', endDate: '12/20/2024', status: 'completed', enrolledStudents: 2198 },
  { id: 'T004', name: '2nd Semester AY 2024-2025', startDate: '01/13/2025', endDate: '05/23/2025', status: 'completed', enrolledStudents: 2210 },
  { id: 'T005', name: 'Summer 2025', startDate: '06/02/2025', endDate: '07/25/2025', status: 'completed', enrolledStudents: 412 },
];

const STATUS_BADGE: Record<string, string> = {
  active: 'bg-emerald-50 text-emerald-600 border border-emerald-100',
  upcoming: 'bg-sky-50 text-sky-600 border border-sky-100',
  completed: 'bg-gray-50 text-gray-400 border border-gray-100',
};

export default function AcademicTermsTab() {
  const [terms, setTerms] = useState<AcademicTerm[]>(initialTerms);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingTerm, setEditingTerm] = useState<AcademicTerm | null>(null);
  const [form, setForm] = useState({ name: '', startDate: '', endDate: '', status: 'upcoming' as AcademicTerm['status'] });
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = terms.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => {
    setEditingTerm(null);
    setForm({ name: '', startDate: '', endDate: '', status: 'upcoming' });
    setShowModal(true);
  };

  const openEdit = (term: AcademicTerm) => {
    setEditingTerm(term);
    setForm({ name: term.name, startDate: term.startDate, endDate: term.endDate, status: term.status });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name || !form.startDate || !form.endDate) return;
    if (editingTerm) {
      setTerms((prev) => prev.map((t) => t.id === editingTerm.id ? { ...t, ...form } : t));
    } else {
      setTerms((prev) => [
        { id: `T${String(prev.length + 1).padStart(3, '0')}`, ...form, enrolledStudents: 0 },
        ...prev,
      ]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    setTerms((prev) => prev.filter((t) => t.id !== id));
    setDeleteId(null);
  };

  return (
    <div>
      {/* Search + Add */}
      <div className="flex flex-col sm:flex-row gap-2.5 mb-4">
        <div className="relative flex-1">
          <Icon name="MagnifyingGlassIcon" size={14} variant="outline" className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search academic terms..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-red-200 focus:border-red-300 transition-all"
          />
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-1.5 px-4 py-2 bg-red-600 text-white rounded-lg text-xs font-semibold hover:bg-red-700 transition-colors"
        >
          <Icon name="PlusIcon" size={14} variant="outline" />
          Add Term
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-100">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              {['Term Name', 'Start Date', 'End Date', 'Students', 'Status', 'Actions'].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-[11px] font-bold text-gray-400 uppercase tracking-wider whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.map((term) => (
              <tr key={term.id} className="hover:bg-gray-50/70 transition-colors">
                <td className="px-4 py-3 text-sm font-semibold text-gray-800">{term.name}</td>
                <td className="px-4 py-3 text-xs font-mono text-gray-500">{term.startDate}</td>
                <td className="px-4 py-3 text-xs font-mono text-gray-500">{term.endDate}</td>
                <td className="px-4 py-3 text-sm font-semibold text-gray-700 tabular-nums">{term.enrolledStudents.toLocaleString()}</td>
                <td className="px-4 py-3">
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-md capitalize ${STATUS_BADGE[term.status]}`}>
                    {term.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEdit(term)}
                      className="p-1.5 rounded-md hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                      aria-label="Edit term"
                    >
                      <Icon name="PencilSquareIcon" size={14} variant="outline" />
                    </button>
                    <button
                      onClick={() => setDeleteId(term.id)}
                      className="p-1.5 rounded-md hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                      aria-label="Delete term"
                    >
                      <Icon name="TrashIcon" size={14} variant="outline" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-sm text-gray-400">No terms found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-[2px] z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl border border-gray-100 w-full max-w-md">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h4 className="text-sm font-bold text-gray-800">{editingTerm ? 'Edit Term' : 'Add Academic Term'}</h4>
              <button onClick={() => setShowModal(false)} className="p-1 rounded-md hover:bg-gray-100 text-gray-400">
                <Icon name="XMarkIcon" size={16} variant="outline" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-4">
              <div>
                <label className="text-[11px] font-semibold text-gray-500 block mb-1.5">Term Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-200 focus:border-red-300 transition-all"
                  placeholder="e.g. 1st Semester AY 2026-2027"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-gray-500 block mb-1.5">Start Date</label>
                  <input
                    type="text"
                    value={form.startDate}
                    onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-200 focus:border-red-300 transition-all"
                    placeholder="MM/DD/YYYY"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-gray-500 block mb-1.5">End Date</label>
                  <input
                    type="text"
                    value={form.endDate}
                    onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-200 focus:border-red-300 transition-all"
                    placeholder="MM/DD/YYYY"
                  />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-gray-500 block mb-1.5">Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value as AcademicTerm['status'] })}
                  className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-200 focus:border-red-300 transition-all"
                >
                  <option value="upcoming">Upcoming</option>
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-2">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 text-xs font-semibold rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors">Cancel</button>
              <button onClick={handleSave} className="px-4 py-2 text-xs font-semibold rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors">Save</button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-[2px] z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl border border-gray-100 w-full max-w-sm p-6">
            <h4 className="text-sm font-bold text-gray-800 mb-1.5">Delete Term?</h4>
            <p className="text-sm text-gray-400 mb-5">This action cannot be undone.</p>
            <div className="flex justify-end gap-2">
              <button onClick={() => setDeleteId(null)} className="px-4 py-2 text-xs font-semibold rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors">Cancel</button>
              <button onClick={() => handleDelete(deleteId)} className="px-4 py-2 text-xs font-semibold rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
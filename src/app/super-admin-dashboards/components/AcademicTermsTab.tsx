'use client';

import { useState } from 'react';
import Icon from '@/src/components/ui/AppIcon';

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

const STATUS_STYLES: Record<string, string> = {
  active: 'bg-success/10 text-success',
  upcoming: 'bg-accent/10 text-accent',
  completed: 'bg-muted text-text-secondary',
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
      const newTerm: AcademicTerm = {
        id: `T${String(terms.length + 1).padStart(3, '0')}`,
        ...form,
        enrolledStudents: 0,
      };
      setTerms((prev) => [newTerm, ...prev]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    setTerms((prev) => prev.filter((t) => t.id !== id));
    setDeleteId(null);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Icon name="MagnifyingGlassIcon" size={16} variant="outline" className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            placeholder="Search academic terms..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm bg-input border border-border rounded-md text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-secondary transition-standard"
        >
          <Icon name="PlusIcon" size={16} variant="outline" />
          Add Term
        </button>
      </div>

      <div className="overflow-x-auto rounded-md border border-border">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              {['Term Name', 'Start Date', 'End Date', 'Students', 'Status', 'Actions'].map((h) => (
                <th key={h} className="px-4 py-3 text-left font-caption text-xs text-text-secondary uppercase tracking-wider whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-card">
            {filtered.map((term) => (
              <tr key={term.id} className="hover:bg-muted/50 transition-standard">
                <td className="px-4 py-3 font-body text-text-primary font-medium">{term.name}</td>
                <td className="px-4 py-3 font-mono text-text-secondary text-xs">{term.startDate}</td>
                <td className="px-4 py-3 font-mono text-text-secondary text-xs">{term.endDate}</td>
                <td className="px-4 py-3 font-mono text-text-primary">{term.enrolledStudents.toLocaleString()}</td>
                <td className="px-4 py-3">
                  <span className={`font-caption text-xs px-2 py-1 rounded-sm capitalize ${STATUS_STYLES[term.status]}`}>
                    {term.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button onClick={() => openEdit(term)} className="p-1.5 rounded hover:bg-primary/10 text-text-secondary hover:text-primary transition-standard" aria-label="Edit term">
                      <Icon name="PencilSquareIcon" size={15} variant="outline" />
                    </button>
                    <button onClick={() => setDeleteId(term.id)} className="p-1.5 rounded hover:bg-error/10 text-text-secondary hover:text-error transition-standard" aria-label="Delete term">
                      <Icon name="TrashIcon" size={15} variant="outline" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-text-secondary font-caption text-sm">No terms found.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-foreground/40 z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-lg shadow-modal border border-border w-full max-w-md">
            <div className="px-6 py-4 border-b border-border flex items-center justify-between">
              <h4 className="font-heading font-semibold text-text-primary">{editingTerm ? 'Edit Term' : 'Add Academic Term'}</h4>
              <button onClick={() => setShowModal(false)} className="p-1 rounded hover:bg-muted text-text-secondary"><Icon name="XMarkIcon" size={18} variant="outline" /></button>
            </div>
            <div className="px-6 py-4 space-y-4">
              <div>
                <label className="font-caption text-xs text-text-secondary block mb-1">Term Name</label>
                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 text-sm bg-input border border-border rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-ring" placeholder="e.g. 1st Semester AY 2026-2027" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-caption text-xs text-text-secondary block mb-1">Start Date</label>
                  <input type="text" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} className="w-full px-3 py-2 text-sm bg-input border border-border rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-ring" placeholder="MM/DD/YYYY" />
                </div>
                <div>
                  <label className="font-caption text-xs text-text-secondary block mb-1">End Date</label>
                  <input type="text" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} className="w-full px-3 py-2 text-sm bg-input border border-border rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-ring" placeholder="MM/DD/YYYY" />
                </div>
              </div>
              <div>
                <label className="font-caption text-xs text-text-secondary block mb-1">Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as AcademicTerm['status'] })} className="w-full px-3 py-2 text-sm bg-input border border-border rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-ring">
                  <option value="upcoming">Upcoming</option>
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-border flex justify-end gap-3">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 text-sm rounded-md border border-border text-text-secondary hover:bg-muted transition-standard">Cancel</button>
              <button onClick={handleSave} className="px-4 py-2 text-sm rounded-md bg-primary text-primary-foreground hover:bg-secondary transition-standard">Save</button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteId && (
        <div className="fixed inset-0 bg-foreground/40 z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-lg shadow-modal border border-border w-full max-w-sm p-6">
            <h4 className="font-heading font-semibold text-text-primary mb-2">Delete Term?</h4>
            <p className="font-body text-sm text-text-secondary mb-5">This action cannot be undone.</p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setDeleteId(null)} className="px-4 py-2 text-sm rounded-md border border-border text-text-secondary hover:bg-muted transition-standard">Cancel</button>
              <button onClick={() => handleDelete(deleteId)} className="px-4 py-2 text-sm rounded-md bg-error text-error-foreground hover:opacity-90 transition-standard">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
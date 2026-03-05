'use client';

import { useState } from 'react';
import Icon from '@/src/components/ui/AppIcon';

interface Department {
  id: string;
  code: string;
  name: string;
  college: string;
  studentCount: number;
  active: boolean;
}

const initialDepts: Department[] = [
  { id: 'D001', code: 'BSCS', name: 'BS Computer Science', college: 'College of Engineering & Technology', studentCount: 412, active: true },
  { id: 'D002', code: 'BSED', name: 'BS Education', college: 'College of Education', studentCount: 387, active: true },
  { id: 'D003', code: 'BSBA', name: 'BS Business Administration', college: 'College of Business', studentCount: 521, active: true },
  { id: 'D004', code: 'BSN', name: 'BS Nursing', college: 'College of Health Sciences', studentCount: 298, active: true },
  { id: 'D005', code: 'BSIT', name: 'BS Information Technology', college: 'College of Engineering & Technology', studentCount: 356, active: true },
  { id: 'D006', code: 'BSPSYCH', name: 'BS Psychology', college: 'College of Arts & Sciences', studentCount: 243, active: false },
  { id: 'D007', code: 'BSACCT', name: 'BS Accountancy', college: 'College of Business', studentCount: 189, active: true },
  { id: 'D008', code: 'BSCRIM', name: 'BS Criminology', college: 'College of Criminal Justice', studentCount: 334, active: true },
];

const PAGE_SIZE = 5;

export default function DepartmentsTab() {
  const [depts, setDepts] = useState<Department[]>(initialDepts);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [editingDept, setEditingDept] = useState<Department | null>(null);
  const [form, setForm] = useState({ code: '', name: '', college: '', active: true });
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = depts.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.code.toLowerCase().includes(search.toLowerCase()) ||
      d.college.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const openAdd = () => {
    setEditingDept(null);
    setForm({ code: '', name: '', college: '', active: true });
    setShowModal(true);
  };

  const openEdit = (dept: Department) => {
    setEditingDept(dept);
    setForm({ code: dept.code, name: dept.name, college: dept.college, active: dept.active });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.code || !form.name || !form.college) return;
    if (editingDept) {
      setDepts((prev) => prev.map((d) => d.id === editingDept.id ? { ...d, ...form } : d));
    } else {
      setDepts((prev) => [
        { id: `D${String(prev.length + 1).padStart(3, '0')}`, ...form, studentCount: 0 },
        ...prev,
      ]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    setDepts((prev) => prev.filter((d) => d.id !== id));
    setDeleteId(null);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Icon name="MagnifyingGlassIcon" size={16} variant="outline" className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            placeholder="Search departments..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="w-full pl-9 pr-4 py-2 text-sm bg-input border border-border rounded-md text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-secondary transition-standard"
        >
          <Icon name="PlusIcon" size={16} variant="outline" />
          Add Department
        </button>
      </div>

      <div className="overflow-x-auto rounded-md border border-border">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              {['Code', 'Department Name', 'College', 'Students', 'Status', 'Actions'].map((h) => (
                <th key={h} className="px-4 py-3 text-left font-caption text-xs text-text-secondary uppercase tracking-wider whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-card">
            {paginated.map((dept) => (
              <tr key={dept.id} className="hover:bg-muted/50 transition-standard">
                <td className="px-4 py-3 font-mono text-xs text-primary font-semibold">{dept.code}</td>
                <td className="px-4 py-3 font-body text-text-primary font-medium">{dept.name}</td>
                <td className="px-4 py-3 font-caption text-xs text-text-secondary">{dept.college}</td>
                <td className="px-4 py-3 font-mono text-text-primary">{dept.studentCount.toLocaleString()}</td>
                <td className="px-4 py-3">
                  <span className={`font-caption text-xs px-2 py-1 rounded-sm ${dept.active ? 'bg-success/10 text-success' : 'bg-muted text-text-secondary'}`}>
                    {dept.active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button onClick={() => openEdit(dept)} className="p-1.5 rounded hover:bg-primary/10 text-text-secondary hover:text-primary transition-standard" aria-label="Edit department">
                      <Icon name="PencilSquareIcon" size={15} variant="outline" />
                    </button>
                    <button onClick={() => setDeleteId(dept.id)} className="p-1.5 rounded hover:bg-error/10 text-text-secondary hover:text-error transition-standard" aria-label="Delete department">
                      <Icon name="TrashIcon" size={15} variant="outline" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {paginated.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-text-secondary font-caption text-sm">No departments found.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-3">
          <span className="font-caption text-xs text-text-secondary">
            Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="w-8 h-8 flex items-center justify-center rounded border border-border text-text-secondary hover:bg-muted disabled:opacity-40 transition-standard"
            >
              <Icon name="ChevronLeftIcon" size={14} variant="outline" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-8 h-8 flex items-center justify-center rounded border text-xs font-medium transition-standard ${
                  p === page ? 'bg-primary text-primary-foreground border-primary' : 'border-border text-text-secondary hover:bg-muted'
                }`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="w-8 h-8 flex items-center justify-center rounded border border-border text-text-secondary hover:bg-muted disabled:opacity-40 transition-standard"
            >
              <Icon name="ChevronRightIcon" size={14} variant="outline" />
            </button>
          </div>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-foreground/40 z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-lg shadow-modal border border-border w-full max-w-md">
            <div className="px-6 py-4 border-b border-border flex items-center justify-between">
              <h4 className="font-heading font-semibold text-text-primary">{editingDept ? 'Edit Department' : 'Add Department'}</h4>
              <button onClick={() => setShowModal(false)} className="p-1 rounded hover:bg-muted text-text-secondary"><Icon name="XMarkIcon" size={18} variant="outline" /></button>
            </div>
            <div className="px-6 py-4 space-y-4">
              <div>
                <label className="font-caption text-xs text-text-secondary block mb-1">Department Code</label>
                <input type="text" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} className="w-full px-3 py-2 text-sm bg-input border border-border rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-ring" placeholder="e.g. BSCS" />
              </div>
              <div>
                <label className="font-caption text-xs text-text-secondary block mb-1">Department Name</label>
                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 text-sm bg-input border border-border rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-ring" placeholder="e.g. BS Computer Science" />
              </div>
              <div>
                <label className="font-caption text-xs text-text-secondary block mb-1">College</label>
                <input type="text" value={form.college} onChange={(e) => setForm({ ...form, college: e.target.value })} className="w-full px-3 py-2 text-sm bg-input border border-border rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-ring" placeholder="e.g. College of Engineering" />
              </div>
              <div className="flex items-center gap-3">
                <input type="checkbox" id="deptActive" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} className="w-4 h-4 accent-primary" />
                <label htmlFor="deptActive" className="font-caption text-sm text-text-primary">Active Department</label>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-border flex justify-end gap-3">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 text-sm rounded-md border border-border text-text-secondary hover:bg-muted transition-standard">Cancel</button>
              <button onClick={handleSave} className="px-4 py-2 text-sm rounded-md bg-primary text-primary-foreground hover:bg-secondary transition-standard">Save</button>
            </div>
          </div>
        </div>
      )}

      {deleteId && (
        <div className="fixed inset-0 bg-foreground/40 z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-lg shadow-modal border border-border w-full max-w-sm p-6">
            <h4 className="font-heading font-semibold text-text-primary mb-2">Delete Department?</h4>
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
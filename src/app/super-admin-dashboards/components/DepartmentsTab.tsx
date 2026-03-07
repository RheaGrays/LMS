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
      {/* Search + Add */}
      <div className="flex flex-col sm:flex-row gap-2.5 mb-4">
        <div className="relative flex-1">
          <Icon name="MagnifyingGlassIcon" size={14} variant="outline" className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search departments..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="w-full pl-8 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-red-200 focus:border-red-300 transition-all"
          />
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-1.5 px-4 py-2 bg-red-600 text-white rounded-lg text-xs font-semibold hover:bg-red-700 transition-colors"
        >
          <Icon name="PlusIcon" size={14} variant="outline" />
          Add Department
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-100">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              {['Code', 'Department Name', 'College', 'Students', 'Status', 'Actions'].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-[11px] font-bold text-gray-400 uppercase tracking-wider whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {paginated.map((dept) => (
              <tr key={dept.id} className="hover:bg-gray-50/70 transition-colors">
                <td className="px-4 py-3 font-mono text-xs font-bold text-red-600">{dept.code}</td>
                <td className="px-4 py-3 text-sm font-semibold text-gray-800">{dept.name}</td>
                <td className="px-4 py-3 text-xs text-gray-500">{dept.college}</td>
                <td className="px-4 py-3 text-sm font-semibold text-gray-700 tabular-nums">{dept.studentCount.toLocaleString()}</td>
                <td className="px-4 py-3">
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-md ${
                    dept.active
                      ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                      : 'bg-gray-50 text-gray-400 border border-gray-100'
                  }`}>
                    {dept.active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEdit(dept)}
                      className="p-1.5 rounded-md hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                      aria-label="Edit department"
                    >
                      <Icon name="PencilSquareIcon" size={14} variant="outline" />
                    </button>
                    <button
                      onClick={() => setDeleteId(dept.id)}
                      className="p-1.5 rounded-md hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                      aria-label="Delete department"
                    >
                      <Icon name="TrashIcon" size={14} variant="outline" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {paginated.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-sm text-gray-400">No departments found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-3">
          <span className="text-[11px] text-gray-400">
            Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="w-7 h-7 flex items-center justify-center rounded-md border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-40 transition-colors"
            >
              <Icon name="ChevronLeftIcon" size={12} variant="outline" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-7 h-7 flex items-center justify-center rounded-md border text-xs font-semibold transition-colors ${
                  p === page
                    ? 'bg-red-600 text-white border-red-600'
                    : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                }`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="w-7 h-7 flex items-center justify-center rounded-md border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-40 transition-colors"
            >
              <Icon name="ChevronRightIcon" size={12} variant="outline" />
            </button>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-[2px] z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl border border-gray-100 w-full max-w-md">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h4 className="text-sm font-bold text-gray-800">{editingDept ? 'Edit Department' : 'Add Department'}</h4>
              <button onClick={() => setShowModal(false)} className="p-1 rounded-md hover:bg-gray-100 text-gray-400">
                <Icon name="XMarkIcon" size={16} variant="outline" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-4">
              {[
                { label: 'Department Code', key: 'code', placeholder: 'e.g. BSCS' },
                { label: 'Department Name', key: 'name', placeholder: 'e.g. BS Computer Science' },
                { label: 'College', key: 'college', placeholder: 'e.g. College of Engineering' },
              ].map((field) => (
                <div key={field.key}>
                  <label className="text-[11px] font-semibold text-gray-500 block mb-1.5">{field.label}</label>
                  <input
                    type="text"
                    value={form[field.key as keyof typeof form] as string}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-200 focus:border-red-300 transition-all"
                    placeholder={field.placeholder}
                  />
                </div>
              ))}
              <div className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  id="deptActive"
                  checked={form.active}
                  onChange={(e) => setForm({ ...form, active: e.target.checked })}
                  className="w-4 h-4 accent-red-600 rounded"
                />
                <label htmlFor="deptActive" className="text-sm text-gray-700 font-medium">Active Department</label>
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
            <h4 className="text-sm font-bold text-gray-800 mb-1.5">Delete Department?</h4>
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
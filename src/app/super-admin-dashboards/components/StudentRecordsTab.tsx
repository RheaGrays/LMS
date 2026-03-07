'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Student {
  id: string;
  studentId: string;
  name: string;
  department: string;
  yearLevel: string;
  email: string;
  photo: string;
  photoAlt: string;
  status: 'active' | 'inactive' | 'graduated';
  totalEntries: number;
}

const initialStudents: Student[] = [
  { id: 'S001', studentId: '2021-00142', name: 'Maria Santos', department: 'BSCS', yearLevel: '4th Year', email: 'maria.santos@cjc.edu.ph', photo: "https://img.rocket.new/generatedImages/rocket_gen_img_192173fcd-1763297914740.png", photoAlt: 'Young Filipino woman with long black hair', status: 'active', totalEntries: 234 },
  { id: 'S002', studentId: '2022-00387', name: 'Juan dela Cruz', department: 'BSBA', yearLevel: '3rd Year', email: 'juan.delacruz@cjc.edu.ph', photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1818f145b-1772542823793.png", photoAlt: 'Young Filipino man with short black hair', status: 'active', totalEntries: 189 },
  { id: 'S003', studentId: '2020-00056', name: 'Ana Reyes', department: 'BSN', yearLevel: '4th Year', email: 'ana.reyes@cjc.edu.ph', photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1355f8040-1772612029080.png", photoAlt: 'Young Filipina woman in nursing uniform', status: 'active', totalEntries: 312 },
  { id: 'S004', studentId: '2023-00891', name: 'Carlo Mendoza', department: 'BSIT', yearLevel: '2nd Year', email: 'carlo.mendoza@cjc.edu.ph', photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1818f145b-1772542823793.png", photoAlt: 'Young Filipino man with glasses', status: 'active', totalEntries: 98 },
  { id: 'S005', studentId: '2021-00234', name: 'Liza Flores', department: 'BSED', yearLevel: '4th Year', email: 'liza.flores@cjc.edu.ph', photo: "https://img.rocket.new/generatedImages/rocket_gen_img_14e10aee8-1772636080892.png", photoAlt: 'Young Filipina woman in yellow blouse', status: 'active', totalEntries: 276 },
  { id: 'S006', studentId: '2019-00023', name: 'Roberto Garcia', department: 'BSACCT', yearLevel: 'Graduated', email: 'roberto.garcia@cjc.edu.ph', photo: "https://images.unsplash.com/photo-1621376225372-43d174fa5c73", photoAlt: 'Filipino man in formal attire', status: 'graduated', totalEntries: 445 },
  { id: 'S007', studentId: '2022-00512', name: 'Patricia Villanueva', department: 'BSPSYCH', yearLevel: '3rd Year', email: 'patricia.villanueva@cjc.edu.ph', photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1bcfc9a1f-1772089873655.png", photoAlt: 'Young Filipina woman with curly hair', status: 'inactive', totalEntries: 67 },
  { id: 'S008', studentId: '2023-01102', name: 'Miguel Torres', department: 'BSCRIM', yearLevel: '1st Year', email: 'miguel.torres@cjc.edu.ph', photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1baaf931e-1772636079147.png", photoAlt: 'Young Filipino man in dark uniform', status: 'active', totalEntries: 45 },
];

const STATUS_BADGE: Record<string, string> = {
  active: 'bg-emerald-50 text-emerald-600 border border-emerald-100',
  inactive: 'bg-gray-50 text-gray-400 border border-gray-100',
  graduated: 'bg-sky-50 text-sky-600 border border-sky-100',
};

const PAGE_SIZE = 5;

export default function StudentRecordsTab() {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [form, setForm] = useState({ studentId: '', name: '', department: '', yearLevel: '', email: '', status: 'active' as Student['status'] });
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.studentId.includes(search) ||
      s.department.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const openAdd = () => {
    setEditingStudent(null);
    setForm({ studentId: '', name: '', department: '', yearLevel: '', email: '', status: 'active' });
    setShowModal(true);
  };

  const openEdit = (s: Student) => {
    setEditingStudent(s);
    setForm({ studentId: s.studentId, name: s.name, department: s.department, yearLevel: s.yearLevel, email: s.email, status: s.status });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.studentId || !form.name || !form.department) return;
    if (editingStudent) {
      setStudents((prev) => prev.map((s) => s.id === editingStudent.id ? { ...s, ...form } : s));
    } else {
      setStudents((prev) => [
        {
          id: `S${String(prev.length + 1).padStart(3, '0')}`,
          ...form,
          photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1985b3cb7-1772636234785.png",
          photoAlt: 'Student profile photo placeholder',
          totalEntries: 0,
        },
        ...prev,
      ]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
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
            placeholder="Search by name, ID, or department..."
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
          Add Student
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-100">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              {['Student', 'ID Number', 'Department', 'Year', 'Entries', 'Status', 'Actions'].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-[11px] font-bold text-gray-400 uppercase tracking-wider whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {paginated.map((student) => (
              <tr key={student.id} className="hover:bg-gray-50/70 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 ring-1 ring-gray-100">
                      <AppImage src={student.photo} alt={student.photoAlt} width={32} height={32} className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-800 truncate leading-tight">{student.name}</p>
                      <p className="text-[11px] text-gray-400 truncate mt-0.5">{student.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-gray-500">{student.studentId}</td>
                <td className="px-4 py-3 font-mono text-xs font-bold text-red-600">{student.department}</td>
                <td className="px-4 py-3 text-xs text-gray-500">{student.yearLevel}</td>
                <td className="px-4 py-3 text-sm font-semibold text-gray-700 tabular-nums">{student.totalEntries}</td>
                <td className="px-4 py-3">
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-md capitalize ${STATUS_BADGE[student.status]}`}>
                    {student.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEdit(student)}
                      className="p-1.5 rounded-md hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                      aria-label="Edit student"
                    >
                      <Icon name="PencilSquareIcon" size={14} variant="outline" />
                    </button>
                    <button
                      onClick={() => setDeleteId(student.id)}
                      className="p-1.5 rounded-md hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                      aria-label="Delete student"
                    >
                      <Icon name="TrashIcon" size={14} variant="outline" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {paginated.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-sm text-gray-400">No students found.</td>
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
              <h4 className="text-sm font-bold text-gray-800">{editingStudent ? 'Edit Student' : 'Add Student'}</h4>
              <button onClick={() => setShowModal(false)} className="p-1 rounded-md hover:bg-gray-100 text-gray-400">
                <Icon name="XMarkIcon" size={16} variant="outline" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-3">
              {[
                { label: 'Student ID', key: 'studentId', placeholder: 'e.g. 2024-00001' },
                { label: 'Full Name', key: 'name', placeholder: 'e.g. Maria Santos' },
                { label: 'Department Code', key: 'department', placeholder: 'e.g. BSCS' },
                { label: 'Year Level', key: 'yearLevel', placeholder: 'e.g. 1st Year' },
                { label: 'Email', key: 'email', placeholder: 'e.g. student@cjc.edu.ph' },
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
              <div>
                <label className="text-[11px] font-semibold text-gray-500 block mb-1.5">Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value as Student['status'] })}
                  className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-200 focus:border-red-300 transition-all"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="graduated">Graduated</option>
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
            <h4 className="text-sm font-bold text-gray-800 mb-1.5">Delete Student Record?</h4>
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
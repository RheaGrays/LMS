'use client';

import { useState } from 'react';
import Icon from '@/src/components/ui/AppIcon';
import AppImage from '@/src/components/ui/AppImage';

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
{ id: 'S001', studentId: '2021-00142', name: 'Maria Santos', department: 'BSCS', yearLevel: '4th Year', email: 'maria.santos@cjc.edu.ph', photo: "https://img.rocket.new/generatedImages/rocket_gen_img_192173fcd-1763297914740.png", photoAlt: 'Young Filipino woman with long black hair in white polo shirt smiling', status: 'active', totalEntries: 234 },
{ id: 'S002', studentId: '2022-00387', name: 'Juan dela Cruz', department: 'BSBA', yearLevel: '3rd Year', email: 'juan.delacruz@cjc.edu.ph', photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1818f145b-1772542823793.png", photoAlt: 'Young Filipino man with short black hair in blue polo shirt', status: 'active', totalEntries: 189 },
{ id: 'S003', studentId: '2020-00056', name: 'Ana Reyes', department: 'BSN', yearLevel: '4th Year', email: 'ana.reyes@cjc.edu.ph', photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1355f8040-1772612029080.png", photoAlt: 'Young Filipina woman in nursing uniform with stethoscope', status: 'active', totalEntries: 312 },
{ id: 'S004', studentId: '2023-00891', name: 'Carlo Mendoza', department: 'BSIT', yearLevel: '2nd Year', email: 'carlo.mendoza@cjc.edu.ph', photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1818f145b-1772542823793.png", photoAlt: 'Young Filipino man with glasses in casual shirt sitting at desk', status: 'active', totalEntries: 98 },
{ id: 'S005', studentId: '2021-00234', name: 'Liza Flores', department: 'BSED', yearLevel: '4th Year', email: 'liza.flores@cjc.edu.ph', photo: "https://img.rocket.new/generatedImages/rocket_gen_img_14e10aee8-1772636080892.png", photoAlt: 'Young Filipina woman in yellow blouse with books in library setting', status: 'active', totalEntries: 276 },
{ id: 'S006', studentId: '2019-00023', name: 'Roberto Garcia', department: 'BSACCT', yearLevel: 'Graduated', email: 'roberto.garcia@cjc.edu.ph', photo: "https://images.unsplash.com/photo-1621376225372-43d174fa5c73", photoAlt: 'Filipino man in formal attire with graduation sash', status: 'graduated', totalEntries: 445 },
{ id: 'S007', studentId: '2022-00512', name: 'Patricia Villanueva', department: 'BSPSYCH', yearLevel: '3rd Year', email: 'patricia.villanueva@cjc.edu.ph', photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1bcfc9a1f-1772089873655.png", photoAlt: 'Young Filipina woman with curly hair in pink blouse smiling', status: 'inactive', totalEntries: 67 },
{ id: 'S008', studentId: '2023-01102', name: 'Miguel Torres', department: 'BSCRIM', yearLevel: '1st Year', email: 'miguel.torres@cjc.edu.ph', photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1baaf931e-1772636079147.png", photoAlt: 'Young Filipino man in dark uniform standing outdoors', status: 'active', totalEntries: 45 }];


const STATUS_STYLES: Record<string, string> = {
  active: 'bg-success/10 text-success',
  inactive: 'bg-muted text-text-secondary',
  graduated: 'bg-primary/10 text-primary'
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
        totalEntries: 0
      },
      ...prev]
      );
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    setDeleteId(null);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Icon name="MagnifyingGlassIcon" size={16} variant="outline" className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            placeholder="Search by name, ID, or department..."
            value={search}
            onChange={(e) => {setSearch(e.target.value);setPage(1);}}
            className="w-full pl-9 pr-4 py-2 text-sm bg-input border border-border rounded-md text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-ring" />
          
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-secondary transition-standard">
          
          <Icon name="PlusIcon" size={16} variant="outline" />
          Add Student
        </button>
      </div>

      <div className="overflow-x-auto rounded-md border border-border">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              {['Student', 'ID Number', 'Department', 'Year', 'Entries', 'Status', 'Actions'].map((h) =>
              <th key={h} className="px-4 py-3 text-left font-caption text-xs text-text-secondary uppercase tracking-wider whitespace-nowrap">{h}</th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-card">
            {paginated.map((student) =>
            <tr key={student.id} className="hover:bg-muted/50 transition-standard">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                      <AppImage src={student.photo} alt={student.photoAlt} width={32} height={32} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="font-body text-text-primary font-medium text-sm">{student.name}</p>
                      <p className="font-caption text-xs text-text-secondary">{student.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-text-secondary">{student.studentId}</td>
                <td className="px-4 py-3 font-mono text-xs text-primary font-semibold">{student.department}</td>
                <td className="px-4 py-3 font-caption text-xs text-text-secondary">{student.yearLevel}</td>
                <td className="px-4 py-3 font-mono text-text-primary">{student.totalEntries}</td>
                <td className="px-4 py-3">
                  <span className={`font-caption text-xs px-2 py-1 rounded-sm capitalize ${STATUS_STYLES[student.status]}`}>
                    {student.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button onClick={() => openEdit(student)} className="p-1.5 rounded hover:bg-primary/10 text-text-secondary hover:text-primary transition-standard" aria-label="Edit student">
                      <Icon name="PencilSquareIcon" size={15} variant="outline" />
                    </button>
                    <button onClick={() => setDeleteId(student.id)} className="p-1.5 rounded hover:bg-error/10 text-text-secondary hover:text-error transition-standard" aria-label="Delete student">
                      <Icon name="TrashIcon" size={15} variant="outline" />
                    </button>
                  </div>
                </td>
              </tr>
            )}
            {paginated.length === 0 &&
            <tr><td colSpan={7} className="px-4 py-8 text-center text-text-secondary font-caption text-sm">No students found.</td></tr>
            }
          </tbody>
        </table>
      </div>

      {totalPages > 1 &&
      <div className="flex items-center justify-between mt-3">
          <span className="font-caption text-xs text-text-secondary">
            Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
          </span>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="w-8 h-8 flex items-center justify-center rounded border border-border text-text-secondary hover:bg-muted disabled:opacity-40 transition-standard">
              <Icon name="ChevronLeftIcon" size={14} variant="outline" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) =>
          <button key={p} onClick={() => setPage(p)} className={`w-8 h-8 flex items-center justify-center rounded border text-xs font-medium transition-standard ${p === page ? 'bg-primary text-primary-foreground border-primary' : 'border-border text-text-secondary hover:bg-muted'}`}>{p}</button>
          )}
            <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="w-8 h-8 flex items-center justify-center rounded border border-border text-text-secondary hover:bg-muted disabled:opacity-40 transition-standard">
              <Icon name="ChevronRightIcon" size={14} variant="outline" />
            </button>
          </div>
        </div>
      }

      {showModal &&
      <div className="fixed inset-0 bg-foreground/40 z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-lg shadow-modal border border-border w-full max-w-md">
            <div className="px-6 py-4 border-b border-border flex items-center justify-between">
              <h4 className="font-heading font-semibold text-text-primary">{editingStudent ? 'Edit Student' : 'Add Student'}</h4>
              <button onClick={() => setShowModal(false)} className="p-1 rounded hover:bg-muted text-text-secondary"><Icon name="XMarkIcon" size={18} variant="outline" /></button>
            </div>
            <div className="px-6 py-4 space-y-3">
              {[
            { label: 'Student ID', key: 'studentId', placeholder: 'e.g. 2024-00001' },
            { label: 'Full Name', key: 'name', placeholder: 'e.g. Maria Santos' },
            { label: 'Department Code', key: 'department', placeholder: 'e.g. BSCS' },
            { label: 'Year Level', key: 'yearLevel', placeholder: 'e.g. 1st Year' },
            { label: 'Email', key: 'email', placeholder: 'e.g. student@cjc.edu.ph' }].
            map((field) =>
            <div key={field.key}>
                  <label className="font-caption text-xs text-text-secondary block mb-1">{field.label}</label>
                  <input
                type="text"
                value={form[field.key as keyof typeof form] as string}
                onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-input border border-border rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder={field.placeholder} />
              
                </div>
            )}
              <div>
                <label className="font-caption text-xs text-text-secondary block mb-1">Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as Student['status'] })} className="w-full px-3 py-2 text-sm bg-input border border-border rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-ring">
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="graduated">Graduated</option>
                </select>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-border flex justify-end gap-3">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 text-sm rounded-md border border-border text-text-secondary hover:bg-muted transition-standard">Cancel</button>
              <button onClick={handleSave} className="px-4 py-2 text-sm rounded-md bg-primary text-primary-foreground hover:bg-secondary transition-standard">Save</button>
            </div>
          </div>
        </div>
      }

      {deleteId &&
      <div className="fixed inset-0 bg-foreground/40 z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-lg shadow-modal border border-border w-full max-w-sm p-6">
            <h4 className="font-heading font-semibold text-text-primary mb-2">Delete Student Record?</h4>
            <p className="font-body text-sm text-text-secondary mb-5">This action cannot be undone.</p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setDeleteId(null)} className="px-4 py-2 text-sm rounded-md border border-border text-text-secondary hover:bg-muted transition-standard">Cancel</button>
              <button onClick={() => handleDelete(deleteId)} className="px-4 py-2 text-sm rounded-md bg-error text-error-foreground hover:opacity-90 transition-standard">Delete</button>
            </div>
          </div>
        </div>
      }
    </div>);

}
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import AdminSidebar from '@/src/components/common/AdminSidebar';
import Icon from '@/src/components/ui/AppIcon';

// ── Types ────────────────────────────────────────────────────────
interface Student {
  id: string;
  studentId: string;
  name: string;
  college: string;
  program: string;
  yearSection: string;
  totalEntries: number;
  lastSeen: string;
  status: 'active' | 'inactive' | 'suspended';
  violations: number;
}

// ── Static data ──────────────────────────────────────────────────
const initialStudents: Student[] = [
  { id: 'S001', studentId: '2021-00142', name: 'Maria Santos',      college: 'CCIS',  program: 'BSCS', yearSection: '3rd · Block A', totalEntries: 47,  lastSeen: 'Mar 5, 2:47 PM',  status: 'active',    violations: 0 },
  { id: 'S002', studentId: '2022-00387', name: 'Juan dela Cruz',    college: 'CABE',  program: 'BSBA', yearSection: '2nd · Block C', totalEntries: 31,  lastSeen: 'Mar 5, 2:45 PM',  status: 'active',    violations: 0 },
  { id: 'S003', studentId: '2020-00056', name: 'Ana Reyes',         college: 'CHS',   program: 'BSN',  yearSection: '4th · Block B', totalEntries: 62,  lastSeen: 'Mar 5, 2:41 PM',  status: 'active',    violations: 0 },
  { id: 'S004', studentId: '2023-00891', name: 'Carlo Mendoza',     college: 'CCIS',  program: 'BSIT', yearSection: '1st · Block D', totalEntries: 18,  lastSeen: 'Mar 5, 2:38 PM',  status: 'suspended', violations: 2 },
  { id: 'S005', studentId: '2021-00203', name: 'Liza Fernandez',    college: 'CEDAS', program: 'BSEd', yearSection: '3rd · Block A', totalEntries: 55,  lastSeen: 'Mar 5, 2:35 PM',  status: 'active',    violations: 0 },
  { id: 'S006', studentId: '2022-00510', name: 'Ryan Bautista',     college: 'COE',   program: 'BSCE', yearSection: '2nd · Block E', totalEntries: 29,  lastSeen: 'Mar 4, 3:10 PM',  status: 'active',    violations: 1 },
  { id: 'S007', studentId: '2020-00089', name: 'Claire Tan',        college: 'CABE',  program: 'BSBA', yearSection: '4th · Block B', totalEntries: 74,  lastSeen: 'Mar 4, 1:22 PM',  status: 'active',    violations: 0 },
  { id: 'S008', studentId: '2023-00204', name: 'Jerome Villanueva', college: 'CCIS',  program: 'BSIT', yearSection: '1st · Block F', totalEntries: 11,  lastSeen: 'Mar 3, 10:05 AM', status: 'inactive',  violations: 0 },
  { id: 'S009', studentId: '2021-00399', name: 'Patricia Gomez',    college: 'CHS',   program: 'DSN',  yearSection: '3rd · Block C', totalEntries: 43,  lastSeen: 'Mar 3, 9:15 AM',  status: 'active',    violations: 0 },
  { id: 'S010', studentId: '2022-00711', name: 'Kevin Ramos',       college: 'CSP',   program: 'BSPM', yearSection: '2nd · Block A', totalEntries: 22,  lastSeen: 'Mar 4, 11:30 AM', status: 'active',    violations: 3 },
  { id: 'S011', studentId: '2021-00522', name: 'Sofia Dela Rosa',   college: 'CABE',  program: 'BSBA', yearSection: '3rd · Block D', totalEntries: 58,  lastSeen: 'Mar 5, 1:10 PM',  status: 'active',    violations: 1 },
  { id: 'S012', studentId: '2023-00914', name: 'Andrei Cruz',       college: 'CCIS',  program: 'BSCS', yearSection: '1st · Block A', totalEntries: 8,   lastSeen: 'Mar 2, 9:00 AM',  status: 'active',    violations: 0 },
];

// ── Style maps ───────────────────────────────────────────────────
const COLLEGE_COLORS: Record<string, string> = {
  CCIS:  'text-blue-400',
  CABE:  'text-violet-400',
  CHS:   'text-emerald-400',
  CEDAS: 'text-amber-400',
  COE:   'text-sky-400',
  CSP:   'text-pink-400',
};

const STATUS_STYLES: Record<string, string> = {
  active:    'text-emerald-400',
  inactive:  'text-gray-500',
  suspended: 'text-orange-400',
};

const PAGE_SIZE = 10;
type FilterTab = 'all' | 'violators' | 'top_violators';

// ── Component ────────────────────────────────────────────────────
export default function StudentManagementInteractive() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isHydrated, setIsHydrated]             = useState(false);

  const [students, setStudents]               = useState<Student[]>(initialStudents);
  const [search, setSearch]                   = useState('');
  const [filterCollege, setFilterCollege]     = useState('all');
  const [filterStatus, setFilterStatus]       = useState('all');
  const [filterTab, setFilterTab]             = useState<FilterTab>('all');
  const [page, setPage]                       = useState(1);
  const [showModal, setShowModal]             = useState(false);
  const [editingStudent, setEditingStudent]   = useState<Student | null>(null);
  const [form, setForm] = useState({
    studentId: '', name: '', college: '', program: '',
    yearSection: '', status: 'active' as Student['status'],
  });
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => { setIsHydrated(true); }, []);

  // ── Derived ────────────────────────────────────────────────────
  const violatorCount    = students.filter((s) => s.violations > 0).length;
  const topViolatorCount = students.filter((s) => s.violations >= 3).length;
  const colleges         = Array.from(new Set(students.map((s) => s.college)));

  const filtered = students.filter((s) => {
    const matchSearch  = s.name.toLowerCase().includes(search.toLowerCase()) || s.studentId.includes(search);
    const matchCollege = filterCollege === 'all' || s.college === filterCollege;
    const matchStatus  = filterStatus  === 'all' || s.status  === filterStatus;
    const matchTab     =
      filterTab === 'all'           ? true :
      filterTab === 'violators'     ? s.violations > 0 :
                                      s.violations >= 3;
    return matchSearch && matchCollege && matchStatus && matchTab;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated  = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const marginLeft = isHydrated ? (sidebarCollapsed ? '64px' : '240px') : '240px';

  // ── Handlers ───────────────────────────────────────────────────
  const openAdd = () => {
    setEditingStudent(null);
    setForm({ studentId: '', name: '', college: '', program: '', yearSection: '', status: 'active' });
    setShowModal(true);
  };

  const openEdit = (s: Student) => {
    setEditingStudent(s);
    setForm({ studentId: s.studentId, name: s.name, college: s.college, program: s.program, yearSection: s.yearSection, status: s.status });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.studentId || !form.name) return;
    if (editingStudent) {
      setStudents((prev) => prev.map((s) => s.id === editingStudent.id ? { ...s, ...form } : s));
    } else {
      setStudents((prev) => [
        { id: `S${String(prev.length + 1).padStart(3, '0')}`, ...form, totalEntries: 0, lastSeen: '—', violations: 0 },
        ...prev,
      ]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    setDeleteId(null);
  };

  const addViolation = (id: string) => {
    setStudents((prev) => prev.map((s) => s.id === id ? { ...s, violations: s.violations + 1 } : s));
  };

  // ── Loading skeleton ────────────────────────────────────────────
  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-[#0f1117] flex items-center justify-center">
        <div className="w-48 h-5 rounded-lg bg-white/5 animate-pulse" />
      </div>
    );
  }

  // ── Render ──────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#0f1117]">
      <AdminSidebar
        isCollapsed={sidebarCollapsed}
        onCollapsedChange={setSidebarCollapsed}
        userRole="super_admin"
      />

      <main style={{ marginLeft }} className="transition-all duration-[250ms] ease-out min-h-screen">

        {/* ── Sticky Header ── */}
        <header className="sticky top-0 z-40 bg-[#0f1117]/95 backdrop-blur-sm border-b border-white/[0.06]">
          <div className="flex items-center justify-between px-8 h-[60px]">
            {/* Breadcrumb */}
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-md bg-red-600 flex items-center justify-center flex-shrink-0">
                <span className="text-white font-black text-[10px] tracking-tight">CJC</span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 text-sm">
                <span className="text-gray-600 font-medium">LIRC Admin</span>
                <span className="text-gray-700 text-base leading-none">/</span>
                <span className="text-white font-semibold">Students</span>
              </div>
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2.5">
              <div className="hidden md:flex items-center gap-1.5 text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-3 py-1.5 rounded-md border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Synced · Just now
              </div>
              <Link
                href="/admin-portal"
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-400 hover:text-white border border-white/10 rounded-md hover:bg-white/5 transition-colors"
              >
                <Icon name="Squares2X2Icon" size={13} variant="outline" />
                Admin Portal
              </Link>
              <Link
                href="/kiosk-scanner-interface"
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-red-600 text-white text-xs font-bold hover:bg-red-700 transition-colors"
              >
                <Icon name="QrCodeIcon" size={13} variant="outline" />
                <span className="hidden sm:inline">Kiosk Mode</span>
              </Link>
              <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white font-bold text-xs ring-2 ring-red-900/40">
                SA
              </div>
            </div>
          </div>
        </header>

        {/* ── Page Content ── */}
        <div className="px-8 py-7 max-w-[1400px] space-y-6">

          {/* Page title row */}
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-bold text-red-500 uppercase tracking-widest mb-1">Management</p>
              <h1 className="text-[22px] font-bold text-white tracking-tight leading-none">Student Management</h1>
              <p className="text-xs text-gray-600 mt-1.5">Cor Jesu College — Learning &amp; Information Resource Center</p>
            </div>
            <button
              onClick={openAdd}
              className="flex items-center gap-2 px-4 py-2.5 bg-red-600 text-white text-sm font-bold rounded-lg hover:bg-red-700 transition-colors shadow-lg shadow-red-900/20"
            >
              <Icon name="PlusIcon" size={15} variant="outline" />
              Add Student
            </button>
          </div>

          {/* ── Card ── */}
          <div className="bg-white/[0.03] border border-white/[0.07] rounded-xl overflow-hidden">

            {/* Card header: filter tabs */}
            <div className="px-5 pt-4 pb-0 border-b border-white/[0.06]">
              <div className="flex items-center gap-0.5">
                {([
                  { id: 'all'           as FilterTab, label: 'All Students',  count: null            },
                  { id: 'violators'     as FilterTab, label: 'Violators',     count: violatorCount    },
                  { id: 'top_violators' as FilterTab, label: 'Top Violators', count: topViolatorCount },
                ]).map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => { setFilterTab(tab.id); setPage(1); }}
                    className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-t-lg border-b-2 -mb-px transition-all whitespace-nowrap ${
                      filterTab === tab.id
                        ? 'border-red-500 text-white bg-white/5'
                        : 'border-transparent text-gray-600 hover:text-gray-300 hover:bg-white/[0.03]'
                    }`}
                  >
                    {tab.label}
                    {tab.count !== null && (
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        filterTab === tab.id
                          ? 'bg-red-600 text-white'
                          : 'bg-white/10 text-gray-600'
                      }`}>
                        {tab.count}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Search + filters row */}
            <div className="px-5 py-3.5 flex flex-wrap items-center gap-2.5 border-b border-white/[0.05]">
              <div className="relative">
                <Icon name="MagnifyingGlassIcon" size={13} variant="outline" className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" />
                <input
                  type="text"
                  placeholder="Search by name or ID..."
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                  className="pl-8 pr-4 py-1.5 text-sm bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-700 focus:outline-none focus:ring-1 focus:ring-white/20 w-52 transition-all"
                />
              </div>

              <select
                value={filterCollege}
                onChange={(e) => { setFilterCollege(e.target.value); setPage(1); }}
                className="px-3 py-1.5 text-sm bg-white/5 border border-white/10 rounded-lg text-gray-400 focus:outline-none focus:ring-1 focus:ring-white/20 transition-all"
              >
                <option value="all">All Departments</option>
                {colleges.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>

              <select
                value={filterStatus}
                onChange={(e) => { setFilterStatus(e.target.value); setPage(1); }}
                className="px-3 py-1.5 text-sm bg-white/5 border border-white/10 rounded-lg text-gray-400 focus:outline-none focus:ring-1 focus:ring-white/20 transition-all"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="suspended">Suspended</option>
              </select>

              <span className="ml-auto text-xs text-gray-600 whitespace-nowrap">
                {filtered.length} student{filtered.length !== 1 ? 's' : ''} found
              </span>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-white/[0.02] border-b border-white/[0.05]">
                  <tr>
                    {['Student ID', 'Name', 'Department', 'Program', 'Year / Section', 'Total Entries', 'Last Seen', 'Status', 'Actions'].map((h) => (
                      <th key={h} className="px-5 py-3 text-left text-[10px] font-bold text-gray-600 uppercase tracking-widest whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((student, i) => (
                    <tr
                      key={student.id}
                      className={`transition-colors hover:bg-white/[0.03] ${
                        i < paginated.length - 1 ? 'border-b border-white/[0.04]' : ''
                      }`}
                    >
                      <td className="px-5 py-3.5 font-mono text-xs text-gray-500">{student.studentId}</td>
                      <td className="px-5 py-3.5 font-semibold text-white whitespace-nowrap">{student.name}</td>
                      <td className="px-5 py-3.5">
                        <span className={`text-xs font-bold ${COLLEGE_COLORS[student.college] ?? 'text-gray-400'}`}>
                          {student.college}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-xs text-gray-400 font-medium">{student.program}</td>
                      <td className="px-5 py-3.5 text-xs text-gray-400">{student.yearSection}</td>
                      <td className="px-5 py-3.5 text-sm font-bold text-white tabular-nums">{student.totalEntries}</td>
                      <td className="px-5 py-3.5 text-xs text-gray-500 font-mono whitespace-nowrap">{student.lastSeen}</td>
                      <td className="px-5 py-3.5">
                        <span className={`text-[11px] font-bold uppercase tracking-wide ${STATUS_STYLES[student.status]}`}>
                          {student.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3 whitespace-nowrap">
                          <button
                            onClick={() => addViolation(student.id)}
                            className="text-xs text-gray-600 hover:text-red-400 font-medium transition-colors"
                          >
                            + Violation
                            {student.violations > 0 && (
                              <span className="ml-0.5 text-red-500 font-bold">({student.violations})</span>
                            )}
                          </button>
                          <button
                            onClick={() => openEdit(student)}
                            className="text-xs text-gray-500 hover:text-white font-medium transition-colors"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => setDeleteId(student.id)}
                            className="p-1 rounded-md hover:bg-white/10 text-gray-700 hover:text-red-400 transition-colors"
                            aria-label="Delete student"
                          >
                            <Icon name="TrashIcon" size={13} variant="outline" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {paginated.length === 0 && (
                    <tr>
                      <td colSpan={9} className="px-5 py-14 text-center text-sm text-gray-700">
                        No students found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between px-5 py-3.5 border-t border-white/[0.05]">
                <span className="text-xs text-gray-600">
                  Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="w-8 h-8 flex items-center justify-center rounded-lg border border-white/10 text-gray-500 hover:bg-white/10 hover:text-white disabled:opacity-30 transition-colors"
                  >
                    <Icon name="ChevronLeftIcon" size={13} variant="outline" />
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`w-8 h-8 flex items-center justify-center rounded-lg text-xs font-bold transition-colors ${
                        p === page
                          ? 'bg-white text-gray-900'
                          : 'border border-white/10 text-gray-500 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="w-8 h-8 flex items-center justify-center rounded-lg border border-white/10 text-gray-500 hover:bg-white/10 hover:text-white disabled:opacity-30 transition-colors"
                  >
                    <Icon name="ChevronRightIcon" size={13} variant="outline" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="px-8 py-6 mt-2">
          <p className="text-[11px] text-gray-800 text-center">
            © {new Date().getFullYear()} Cor Jesu College — Learning &amp; Information Resource Center
          </p>
        </footer>
      </main>

      {/* ── Add / Edit Modal ── */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-[3px] z-50 flex items-center justify-center p-4">
          <div className="bg-[#1a1d27] rounded-xl shadow-2xl border border-white/10 w-full max-w-lg">
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <h4 className="text-sm font-bold text-white">
                {editingStudent ? 'Edit Student' : 'Add Student'}
              </h4>
              <button
                onClick={() => setShowModal(false)}
                className="p-1 rounded-md hover:bg-white/10 text-gray-500 transition-colors"
              >
                <Icon name="XMarkIcon" size={16} variant="outline" />
              </button>
            </div>
            <div className="px-6 py-4 grid grid-cols-2 gap-4">
              {[
                { label: 'Student ID',     key: 'studentId',   placeholder: 'e.g. 2024-00001'   },
                { label: 'Full Name',      key: 'name',        placeholder: 'e.g. Maria Santos'  },
                { label: 'College / Dept', key: 'college',     placeholder: 'e.g. CCIS'          },
                { label: 'Program',        key: 'program',     placeholder: 'e.g. BSCS'          },
                { label: 'Year / Section', key: 'yearSection', placeholder: 'e.g. 3rd · Block A' },
              ].map((field) => (
                <div key={field.key}>
                  <label className="text-[11px] font-semibold text-gray-500 block mb-1.5">
                    {field.label}
                  </label>
                  <input
                    type="text"
                    value={form[field.key as keyof typeof form] as string}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-700 focus:outline-none focus:ring-1 focus:ring-white/25 transition-all"
                    placeholder={field.placeholder}
                  />
                </div>
              ))}
              <div>
                <label className="text-[11px] font-semibold text-gray-500 block mb-1.5">Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value as Student['status'] })}
                  className="w-full px-3 py-2 text-sm bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-white/25 transition-all"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="suspended">Suspended</option>
                </select>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-white/10 flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-xs font-semibold rounded-lg border border-white/10 text-gray-400 hover:bg-white/5 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Delete Confirm ── */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-[3px] z-50 flex items-center justify-center p-4">
          <div className="bg-[#1a1d27] rounded-xl shadow-2xl border border-white/10 w-full max-w-sm p-6">
            <h4 className="text-sm font-bold text-white mb-1.5">Delete Student Record?</h4>
            <p className="text-sm text-gray-500 mb-5">This action cannot be undone.</p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setDeleteId(null)}
                className="px-4 py-2 text-xs font-semibold rounded-lg border border-white/10 text-gray-400 hover:bg-white/5 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteId)}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
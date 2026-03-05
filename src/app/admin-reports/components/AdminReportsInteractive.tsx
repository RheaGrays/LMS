'use client';

import { useState, useMemo, useEffect } from 'react';
import AdminSidebar from '@/src/components/common/AdminSidebar';
import Icon from '@/src/components/ui/AppIcon';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
  LineChart, Line,
} from 'recharts';

// ─── Types ───────────────────────────────────────────────────────────────────
interface EntryLog {
  id: string;
  studentId: string;
  studentName: string;
  department: string;
  program: string;
  yearLevel: string;
  section: string;
  date: string;
  time: string;
  status: 'Approved' | 'Denied';
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const DEPARTMENTS: Record<string, Record<string, string[]>> = {
  CCIS: {
    BSCS: ['1A','1B','2A','2B','3A','3B','4A','4B'],
    BSIT: ['1A','1B','2A','2B','3A','3B','4A','4B'],
    BSIS: ['1A','1B','2A','2B','3A','3B'],
  },
  COED: {
    BEED: ['1A','1B','2A','2B','3A','3B','4A','4B'],
    BSED: ['1A','1B','2A','2B','3A','3B','4A','4B'],
  },
  CBA: {
    BSBA: ['1A','1B','2A','2B','3A','3B','4A','4B'],
    BSA:  ['1A','1B','2A','2B','3A','3B','4A','4B'],
    BSHRM:['1A','1B','2A','2B','3A','3B'],
  },
  CON: {
    BSN: ['1A','1B','2A','2B','3A','3B','4A','4B'],
  },
  CEAS: {
    BSCE: ['1A','1B','2A','2B','3A','3B','4A','4B'],
    BSEE: ['1A','1B','2A','2B','3A','3B'],
    BSME: ['1A','1B','2A','2B','3A','3B'],
  },
};

const YEAR_LEVEL_LABELS: Record<string, string> = {
  '1': '1st Year',
  '2': '2nd Year',
  '3': '3rd Year',
  '4': '4th Year',
};

const STUDENT_NAMES = [
  'Juan dela Cruz','Maria Santos','Jose Reyes','Ana Garcia','Pedro Bautista',
  'Rosa Mendoza','Carlos Villanueva','Liza Fernandez','Miguel Torres','Elena Ramos',
  'Antonio Flores','Carmen Aquino','Roberto Castillo','Marites Soriano','Eduardo Lim',
  'Cristina Tan','Fernando Ong','Josephine Cruz','Renato Navarro','Maricel Diaz',
  'Danilo Aguilar','Rowena Pascual','Alfredo Morales','Teresita Salazar','Ernesto Reyes',
  'Natividad Gomez','Rodrigo Espinosa','Corazon Dela Rosa','Domingo Manalo','Felicitas Ocampo',
];

function generateMockData(): EntryLog[] {
  const logs: EntryLog[] = [];
  const depts = Object.keys(DEPARTMENTS);
  let id = 1;
  for (let d = 89; d >= 0; d--) {
    const date = new Date(2026, 2, 4);
    date.setDate(date.getDate() - d);
    const dateStr = date.toISOString().split('T')[0];
    const count = Math.floor(Math.random() * 8) + 1;
    for (let i = 0; i < count; i++) {
      const dept = depts[Math.floor(Math.random() * depts.length)];
      const programs = Object.keys(DEPARTMENTS[dept]);
      const program = programs[Math.floor(Math.random() * programs.length)];
      const sections = DEPARTMENTS[dept][program];
      const section = sections[Math.floor(Math.random() * sections.length)];
      const name = STUDENT_NAMES[Math.floor(Math.random() * STUDENT_NAMES.length)];
      const hour = 7 + Math.floor(Math.random() * 11);
      const min = Math.floor(Math.random() * 60);
      const timeStr = `${String(hour).padStart(2,'0')}:${String(min).padStart(2,'0')}:00`;
      const status: 'Approved' | 'Denied' = Math.random() > 0.12 ? 'Approved' : 'Denied';
      const yearNum = section.charAt(0);
      const yearLevel = YEAR_LEVEL_LABELS[yearNum] ?? `Year ${yearNum}`;
      logs.push({
        id: String(id++),
        studentId: `CJC-2023-${String(10000 + id).slice(1)}`,
        studentName: name,
        department: dept,
        program,
        yearLevel,
        section,
        date: dateStr,
        time: timeStr,
        status,
      });
    }
  }
  return logs;
}

const ALL_LOGS = generateMockData();

const COLORS = ['#1e3a5f','#c9a84c','#2e6da4','#e8b84b','#3a7bd5','#f0c040','#1a5276','#d4a017'];

// ─── Export Helpers ───────────────────────────────────────────────────────────
function buildExportRows(logs: EntryLog[]) {
  return logs.map(l => ({
    'Student ID': l.studentId,
    'Name': l.studentName,
    'Department': l.department,
    'Program': l.program,
    'Year Level': l.yearLevel,
    'Section': l.section,
    'Date': l.date,
    'Time': l.time,
    'Status': l.status,
  }));
}

async function exportToExcel(logs: EntryLog[], filename: string) {
  const XLSX = (await import('xlsx')).default;
  const rows = buildExportRows(logs);
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Report');
  XLSX.writeFile(wb, `${filename}.xlsx`);
}

async function exportToPDF(logs: EntryLog[], filename: string, title: string) {
  const { default: jsPDF } = await import('jspdf');
  const { default: autoTable } = await import('jspdf-autotable');
  const doc = new jsPDF({ orientation: 'landscape' });
  doc.setFontSize(14);
  doc.setTextColor(30, 58, 95);
  doc.text('Cor Jesu College — LIRC', 14, 14);
  doc.setFontSize(11);
  doc.text(title, 14, 22);
  doc.setFontSize(9);
  doc.setTextColor(100);
  doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 29);
  autoTable(doc, {
    startY: 34,
    head: [['Student ID','Name','Department','Program','Year Level','Section','Date','Time','Status']],
    body: logs.map(l => [l.studentId, l.studentName, l.department, l.program, l.yearLevel, l.section, l.date, l.time, l.status]),
    headStyles: { fillColor: [30, 58, 95], textColor: 255, fontSize: 8 },
    bodyStyles: { fontSize: 8 },
    alternateRowStyles: { fillColor: [245, 247, 250] },
    columnStyles: { 8: { cellWidth: 18 } },
  });
  doc.save(`${filename}.pdf`);
}

async function exportToWord(logs: EntryLog[], filename: string, title: string) {
  const { Document, Packer, Paragraph, Table, TableRow, TableCell, TextRun, WidthType, AlignmentType, HeadingLevel, BorderStyle } = await import('docx');
  const { saveAs } = await import('file-saver');

  const headerCells = ['Student ID','Name','Department','Program','Year Level','Section','Date','Time','Status'].map(h =>
    new TableCell({
      children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, size: 18, color: 'FFFFFF' })], alignment: AlignmentType.CENTER })],
      shading: { fill: '1e3a5f' },
      borders: { top: { style: BorderStyle.SINGLE, size: 1 }, bottom: { style: BorderStyle.SINGLE, size: 1 }, left: { style: BorderStyle.SINGLE, size: 1 }, right: { style: BorderStyle.SINGLE, size: 1 } },
    })
  );

  const dataRows = logs.map(l =>
    new TableRow({
      children: [l.studentId, l.studentName, l.department, l.program, l.yearLevel, l.section, l.date, l.time, l.status].map(val =>
        new TableCell({
          children: [new Paragraph({ children: [new TextRun({ text: val, size: 16 })] })],
          borders: { top: { style: BorderStyle.SINGLE, size: 1 }, bottom: { style: BorderStyle.SINGLE, size: 1 }, left: { style: BorderStyle.SINGLE, size: 1 }, right: { style: BorderStyle.SINGLE, size: 1 } },
        })
      ),
    })
  );

  const doc = new Document({
    sections: [{
      children: [
        new Paragraph({ text: 'Cor Jesu College — Learning & Information Resource Center', heading: HeadingLevel.HEADING_1 }),
        new Paragraph({ text: title, heading: HeadingLevel.HEADING_2 }),
        new Paragraph({ children: [new TextRun({ text: `Generated: ${new Date().toLocaleString()}`, italics: true, size: 18, color: '666666' })] }),
        new Paragraph({ text: '' }),
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [new TableRow({ children: headerCells, tableHeader: true }), ...dataRows],
        }),
      ],
    }],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, `${filename}.docx`);
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function AdminReportsInteractive() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  // Filters
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedProgram, setSelectedProgram] = useState('All');
  const [selectedYearLevel, setSelectedYearLevel] = useState('All');
  const [selectedSection, setSelectedSection] = useState('All');
  const [timePeriod, setTimePeriod] = useState<'days'|'weeks'|'months'|'year'>('months');
  const [dateFrom, setDateFrom] = useState('2026-02-01');
  const [dateTo, setDateTo] = useState('2026-03-04');

  // Table
  const [search, setSearch] = useState('');
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortCol, setSortCol] = useState<keyof EntryLog>('date');
  const [sortDir, setSortDir] = useState<'asc'|'desc'>('desc');

  // Report state
  const [reportGenerated, setReportGenerated] = useState(false);
  const [activeFilters, setActiveFilters] = useState({ dept: 'All', program: 'All', yearLevel: 'All', section: 'All', period: 'months' as string, from: '2026-02-01', to: '2026-03-04' });
  const [toast, setToast] = useState<string|null>(null);
  const [exportLoading, setExportLoading] = useState<string|null>(null);

  useEffect(() => { setIsHydrated(true); }, []);

  const contentMargin = isHydrated
    ? sidebarCollapsed ? 'lg:ml-[64px]' : 'lg:ml-[240px]'
    : 'lg:ml-[240px]';

  // Cascading dropdowns
  const departments = ['All', ...Object.keys(DEPARTMENTS)];
  const programs = useMemo(() => {
    if (selectedDept === 'All') return ['All'];
    return ['All', ...Object.keys(DEPARTMENTS[selectedDept])];
  }, [selectedDept]);
  const yearLevels = ['All', '1st Year', '2nd Year', '3rd Year', '4th Year'];
  const sections = useMemo(() => {
    if (selectedDept === 'All' || selectedProgram === 'All') return ['All'];
    return ['All', ...(DEPARTMENTS[selectedDept]?.[selectedProgram] ?? [])];
  }, [selectedDept, selectedProgram]);

  const handleDeptChange = (v: string) => { setSelectedDept(v); setSelectedProgram('All'); setSelectedYearLevel('All'); setSelectedSection('All'); };
  const handleProgramChange = (v: string) => { setSelectedProgram(v); setSelectedYearLevel('All'); setSelectedSection('All'); };

  const handleGenerate = () => {
    setActiveFilters({ dept: selectedDept, program: selectedProgram, yearLevel: selectedYearLevel, section: selectedSection, period: timePeriod, from: dateFrom, to: dateTo });
    setReportGenerated(true);
    setCurrentPage(1);
    showToast('Report generated successfully!');
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  // Filtered data based on active filters
  const filteredLogs = useMemo(() => {
    return ALL_LOGS.filter(log => {
      if (activeFilters.dept !== 'All' && log.department !== activeFilters.dept) return false;
      if (activeFilters.program !== 'All' && log.program !== activeFilters.program) return false;
      if (activeFilters.yearLevel !== 'All' && log.yearLevel !== activeFilters.yearLevel) return false;
      if (activeFilters.section !== 'All' && log.section !== activeFilters.section) return false;
      if (log.date < activeFilters.from || log.date > activeFilters.to) return false;
      return true;
    });
  }, [activeFilters]);

  // Summary metrics
  const totalEntries = filteredLogs.length;
  const uniqueStudents = new Set(filteredLogs.map(l => l.studentId)).size;
  const deniedEntries = filteredLogs.filter(l => l.status === 'Denied').length;
  const peakDay = useMemo(() => {
    const counts: Record<string, number> = {};
    filteredLogs.forEach(l => { counts[l.date] = (counts[l.date] || 0) + 1; });
    const sorted = Object.entries(counts).sort((a,b) => b[1]-a[1]);
    return sorted[0]?.[0] ?? 'N/A';
  }, [filteredLogs]);

  // Table data
  const searchedLogs = useMemo(() => {
    const q = search.toLowerCase();
    return filteredLogs.filter(l =>
      !q ||
      l.studentId.toLowerCase().includes(q) ||
      l.studentName.toLowerCase().includes(q) ||
      l.department.toLowerCase().includes(q) ||
      l.program.toLowerCase().includes(q) ||
      l.yearLevel.toLowerCase().includes(q) ||
      l.section.toLowerCase().includes(q)
    );
  }, [filteredLogs, search]);

  const sortedLogs = useMemo(() => {
    return [...searchedLogs].sort((a, b) => {
      const av = a[sortCol] as string;
      const bv = b[sortCol] as string;
      return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
    });
  }, [searchedLogs, sortCol, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sortedLogs.length / rowsPerPage));
  const pagedLogs = sortedLogs.slice((currentPage-1)*rowsPerPage, currentPage*rowsPerPage);

  const handleSort = (col: keyof EntryLog) => {
    if (sortCol === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortCol(col); setSortDir('asc'); }
  };

  // Chart data
  const barChartData = useMemo(() => {
    const counts: Record<string, number> = {};
    filteredLogs.forEach(l => {
      let key = l.date;
      if (activeFilters.period === 'weeks') {
        let d = new Date(l.date);
        const week = Math.ceil(d.getDate() / 7);
        key = `${d.getFullYear()}-W${String(week).padStart(2,'0')}`;
      } else if (activeFilters.period === 'months') {
        key = l.date.slice(0,7);
      } else if (activeFilters.period === 'year') {
        key = l.date.slice(0,4);
      }
      counts[key] = (counts[key] || 0) + 1;
    });
    return Object.entries(counts).sort((a,b)=>a[0].localeCompare(b[0])).map(([k,v])=>({ period: k, entries: v }));
  }, [filteredLogs, activeFilters.period]);

  const pieChartData = useMemo(() => {
    const counts: Record<string, number> = {};
    filteredLogs.forEach(l => { counts[l.department] = (counts[l.department]||0)+1; });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [filteredLogs]);

  const lineChartData = useMemo(() => {
    const counts: Record<string, { approved: number; denied: number }> = {};
    filteredLogs.forEach(l => {
      let key = l.date.slice(0,7);
      if (!counts[key]) counts[key] = { approved: 0, denied: 0 };
      if (l.status === 'Approved') counts[key].approved++;
      else counts[key].denied++;
    });
    return Object.entries(counts).sort((a,b)=>a[0].localeCompare(b[0])).map(([k,v])=>({ month: k, ...v }));
  }, [filteredLogs]);

  const getReportTitle = () => {
    const parts = [];
    if (activeFilters.dept !== 'All') parts.push(activeFilters.dept);
    if (activeFilters.program !== 'All') parts.push(activeFilters.program);
    if (activeFilters.yearLevel !== 'All') parts.push(activeFilters.yearLevel);
    if (activeFilters.section !== 'All') parts.push(`Section ${activeFilters.section}`);
    parts.push(`${activeFilters.from} to ${activeFilters.to}`);
    return `Attendance Report — ${parts.join(' | ')}`;
  };

  const getFilename = () => {
    const parts = ['LIRC-Report'];
    if (activeFilters.dept !== 'All') parts.push(activeFilters.dept);
    if (activeFilters.program !== 'All') parts.push(activeFilters.program);
    if (activeFilters.yearLevel !== 'All') parts.push(activeFilters.yearLevel.replace(' ', ''));
    if (activeFilters.section !== 'All') parts.push(activeFilters.section);
    parts.push(activeFilters.from, activeFilters.to);
    return parts.join('_');
  };

  const handleExport = async (format: string) => {
    if (exportLoading) return;
    setExportLoading(format);
    try {
      const filename = getFilename();
      const title = getReportTitle();
      if (format === 'Excel') {
        await exportToExcel(sortedLogs, filename);
        showToast('Excel file downloaded successfully!');
      } else if (format === 'PDF') {
        await exportToPDF(sortedLogs, filename, title);
        showToast('PDF file downloaded successfully!');
      } else if (format === 'Word') {
        await exportToWord(sortedLogs, filename, title);
        showToast('Word document downloaded successfully!');
      } else if (format === 'Print') {
        window.print();
        showToast('Print dialog opened!');
      }
    } catch (err) {
      console.error('Export error:', err);
      showToast(`Export failed. Please try again.`);
    } finally {
      setExportLoading(null);
    }
  };

  const SortIcon = ({ col }: { col: keyof EntryLog }) => (
    <span className="ml-1 inline-flex flex-col">
      <span className={`text-[8px] leading-none ${sortCol===col && sortDir==='asc' ? 'text-[#c9a84c]' : 'text-gray-400'}`}>▲</span>
      <span className={`text-[8px] leading-none ${sortCol===col && sortDir==='desc' ? 'text-[#c9a84c]' : 'text-gray-400'}`}>▼</span>
    </span>
  );

  const exportButtons = [
    { fmt: 'Excel', icon: 'TableCellsIcon', color: 'text-green-700 border-green-600 hover:bg-green-600 hover:text-white' },
    { fmt: 'PDF', icon: 'DocumentTextIcon', color: 'text-red-700 border-red-600 hover:bg-red-600 hover:text-white' },
    { fmt: 'Word', icon: 'DocumentIcon', color: 'text-blue-700 border-blue-600 hover:bg-blue-600 hover:text-white' },
    { fmt: 'Print', icon: 'PrinterIcon', color: 'text-[#1e3a5f] border-[#1e3a5f] hover:bg-[#1e3a5f] hover:text-white' },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <AdminSidebar
        isCollapsed={sidebarCollapsed}
        onCollapsedChange={setSidebarCollapsed}
        userRole="super_admin"
      />

      {/* Toast */}
      {toast && (
        <div className="fixed top-4 right-4 z-[200] bg-[#1e3a5f] text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 text-sm">
          <Icon name="CheckCircleIcon" size={16} variant="solid" className="text-[#c9a84c]" />
          {toast}
        </div>
      )}

      <div className={`transition-all duration-[250ms] ease-out ${contentMargin} pt-16 lg:pt-0`}>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">

          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Icon name="DocumentChartBarIcon" size={22} variant="solid" className="text-[#1e3a5f]" />
                <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Admin Reports</h1>
              </div>
              <p className="text-sm text-[var(--color-text-secondary)]">
                Cor Jesu College — Learning &amp; Information Resource Center
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)] bg-[var(--color-surface)] border border-border rounded-lg px-3 py-2">
              <Icon name="ClockIcon" size={14} variant="outline" />
              <span>Mar 4, 2026</span>
            </div>
          </div>

          {/* ── Filters Panel ── */}
          <div className="bg-white border border-border rounded-xl shadow-sm p-5 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Icon name="FunnelIcon" size={18} variant="solid" className="text-[#1e3a5f]" />
              <h2 className="font-semibold text-[#1e3a5f] text-base">Report Filters</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7 gap-4">
              {/* Department */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-[var(--color-text-secondary)]">Department</label>
                <select
                  value={selectedDept}
                  onChange={e => handleDeptChange(e.target.value)}
                  className="border border-border rounded-lg px-3 py-2 text-sm bg-white text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/30"
                >
                  {departments.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              {/* Program */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-[var(--color-text-secondary)]">Program</label>
                <select
                  value={selectedProgram}
                  onChange={e => handleProgramChange(e.target.value)}
                  disabled={selectedDept === 'All'}
                  className="border border-border rounded-lg px-3 py-2 text-sm bg-white text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/30 disabled:opacity-50"
                >
                  {programs.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              {/* Year Level */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-[var(--color-text-secondary)]">Year Level</label>
                <select
                  value={selectedYearLevel}
                  onChange={e => { setSelectedYearLevel(e.target.value); setSelectedSection('All'); }}
                  className="border border-border rounded-lg px-3 py-2 text-sm bg-white text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/30"
                >
                  {yearLevels.map(y => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>
              {/* Section */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-[var(--color-text-secondary)]">Section/Block</label>
                <select
                  value={selectedSection}
                  onChange={e => setSelectedSection(e.target.value)}
                  disabled={selectedProgram === 'All'}
                  className="border border-border rounded-lg px-3 py-2 text-sm bg-white text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/30 disabled:opacity-50"
                >
                  {sections.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              {/* Time Period */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-[var(--color-text-secondary)]">Time Period</label>
                <select
                  value={timePeriod}
                  onChange={e => setTimePeriod(e.target.value as any)}
                  className="border border-border rounded-lg px-3 py-2 text-sm bg-white text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/30"
                >
                  <option value="days">Days</option>
                  <option value="weeks">Weeks</option>
                  <option value="months">Months</option>
                  <option value="year">Year</option>
                </select>
              </div>
              {/* Date From */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-[var(--color-text-secondary)]">From</label>
                <input
                  type="date"
                  value={dateFrom}
                  onChange={e => setDateFrom(e.target.value)}
                  className="border border-border rounded-lg px-3 py-2 text-sm bg-white text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/30"
                />
              </div>
              {/* Date To */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-[var(--color-text-secondary)]">To</label>
                <input
                  type="date"
                  value={dateTo}
                  onChange={e => setDateTo(e.target.value)}
                  className="border border-border rounded-lg px-3 py-2 text-sm bg-white text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/30"
                />
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <button
                onClick={handleGenerate}
                className="flex items-center gap-2 bg-[#1e3a5f] hover:bg-[#162d4a] text-white px-6 py-2.5 rounded-lg font-semibold text-sm transition-colors shadow-sm border-b-2 border-[#c9a84c]"
              >
                <Icon name="DocumentMagnifyingGlassIcon" size={16} variant="solid" />
                Generate Report
              </button>
            </div>
          </div>

          {reportGenerated && (
            <>
              {/* ── Summary Cards ── */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {[
                  { label: 'Total Entries', value: totalEntries, icon: 'ArrowRightCircleIcon', color: '#1e3a5f' },
                  { label: 'Unique Students', value: uniqueStudents, icon: 'UserGroupIcon', color: '#2e6da4' },
                  { label: 'Peak Day', value: peakDay, icon: 'CalendarDaysIcon', color: '#c9a84c' },
                  { label: 'Denied Entries', value: deniedEntries, icon: 'XCircleIcon', color: '#dc2626' },
                ].map(card => (
                  <div key={card.label} className="bg-white border border-border rounded-xl p-4 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: card.color + '18' }}>
                      <Icon name={card.icon as any} size={22} variant="solid" style={{ color: card.color }} />
                    </div>
                    <div>
                      <p className="text-xs text-[var(--color-text-secondary)] font-medium">{card.label}</p>
                      <p className="text-xl font-bold text-[var(--color-text-primary)]">{card.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* ── Export Buttons ── */}
              <div className="flex flex-wrap gap-2 mb-6 items-center">
                <span className="text-xs font-semibold text-[var(--color-text-secondary)] mr-1">Export as:</span>
                {exportButtons.map(({ fmt, icon, color }) => (
                  <button
                    key={fmt}
                    onClick={() => handleExport(fmt)}
                    disabled={exportLoading !== null}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-lg border text-sm font-medium transition-colors disabled:opacity-60 disabled:cursor-not-allowed ${color}`}
                  >
                    {exportLoading === fmt ? (
                      <svg className="animate-spin w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                      </svg>
                    ) : (
                      <Icon name={icon as any} size={14} variant="outline" />
                    )}
                    {fmt}
                  </button>
                ))}
              </div>

              {/* ── Charts Row ── */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
                {/* Bar Chart */}
                <div className="bg-white border border-border rounded-xl p-5 shadow-sm">
                  <h3 className="font-semibold text-[#1e3a5f] text-sm mb-4 flex items-center gap-2">
                    <Icon name="ChartBarIcon" size={16} variant="solid" className="text-[#c9a84c]" />
                    Entries per {activeFilters.period.charAt(0).toUpperCase()+activeFilters.period.slice(1)}
                  </h3>
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={barChartData} margin={{ top:4, right:8, left:-20, bottom:0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="period" tick={{ fontSize:10 }} tickFormatter={v => v.length > 7 ? v.slice(5) : v} />
                      <YAxis tick={{ fontSize:10 }} />
                      <Tooltip />
                      <Bar dataKey="entries" fill="#1e3a5f" radius={[4,4,0,0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Pie Chart */}
                <div className="bg-white border border-border rounded-xl p-5 shadow-sm">
                  <h3 className="font-semibold text-[#1e3a5f] text-sm mb-4 flex items-center gap-2">
                    <Icon name="ChartPieIcon" size={16} variant="solid" className="text-[#c9a84c]" />
                    Department Breakdown
                  </h3>
                  <ResponsiveContainer width="100%" height={220}>
                    <PieChart>
                      <Pie data={pieChartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={75} label={({ name, percent }) => `${name} ${(percent*100).toFixed(0)}%`} labelLine={false}>
                        {pieChartData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                      </Pie>
                      <Tooltip />
                      <Legend iconSize={10} wrapperStyle={{ fontSize:11 }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                {/* Line Chart */}
                <div className="bg-white border border-border rounded-xl p-5 shadow-sm">
                  <h3 className="font-semibold text-[#1e3a5f] text-sm mb-4 flex items-center gap-2">
                    <Icon name="PresentationChartLineIcon" size={16} variant="solid" className="text-[#c9a84c]" />
                    Trend Analysis
                  </h3>
                  <ResponsiveContainer width="100%" height={220}>
                    <LineChart data={lineChartData} margin={{ top:4, right:8, left:-20, bottom:0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="month" tick={{ fontSize:10 }} />
                      <YAxis tick={{ fontSize:10 }} />
                      <Tooltip />
                      <Legend iconSize={10} wrapperStyle={{ fontSize:11 }} />
                      <Line type="monotone" dataKey="approved" stroke="#1e3a5f" strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="denied" stroke="#dc2626" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* ── Data Table ── */}
              <div className="bg-white border border-border rounded-xl shadow-sm overflow-hidden mb-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 border-b border-border">
                  <h3 className="font-semibold text-[#1e3a5f] text-sm flex items-center gap-2">
                    <Icon name="TableCellsIcon" size={16} variant="solid" className="text-[#c9a84c]" />
                    Entry Log ({sortedLogs.length} records)
                  </h3>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Icon name="MagnifyingGlassIcon" size={14} variant="outline" className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--color-text-secondary)]" />
                      <input
                        type="text"
                        placeholder="Search..."
                        value={search}
                        onChange={e => { setSearch(e.target.value); setCurrentPage(1); }}
                        className="pl-8 pr-3 py-1.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/30 w-48"
                      />
                    </div>
                    <select
                      value={rowsPerPage}
                      onChange={e => { setRowsPerPage(Number(e.target.value)); setCurrentPage(1); }}
                      className="border border-border rounded-lg px-2 py-1.5 text-sm focus:outline-none"
                    >
                      {[10,25,50].map(n => <option key={n} value={n}>{n} rows</option>)}
                    </select>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-[#1e3a5f]/5">
                      <tr>
                        {([
                          ['studentId','Student ID'],
                          ['studentName','Name'],
                          ['department','Department'],
                          ['program','Program'],
                          ['yearLevel','Year Level'],
                          ['section','Section'],
                          ['date','Date'],
                          ['time','Time'],
                          ['status','Status'],
                        ] as [keyof EntryLog, string][]).map(([col, label]) => (
                          <th
                            key={col}
                            onClick={() => handleSort(col)}
                            className="text-left px-4 py-3 font-semibold text-[#1e3a5f] text-xs cursor-pointer hover:bg-[#1e3a5f]/10 select-none whitespace-nowrap"
                          >
                            {label}<SortIcon col={col} />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {pagedLogs.length === 0 ? (
                        <tr><td colSpan={9} className="text-center py-10 text-[var(--color-text-secondary)] text-sm">No records found.</td></tr>
                      ) : pagedLogs.map(log => (
                        <tr key={log.id} className="hover:bg-[#1e3a5f]/3 transition-colors">
                          <td className="px-4 py-3 font-mono text-xs text-[var(--color-text-secondary)]">{log.studentId}</td>
                          <td className="px-4 py-3 font-medium text-[var(--color-text-primary)] whitespace-nowrap">{log.studentName}</td>
                          <td className="px-4 py-3">
                            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-[#1e3a5f]/10 text-[#1e3a5f]">{log.department}</span>
                          </td>
                          <td className="px-4 py-3 text-[var(--color-text-secondary)]">{log.program}</td>
                          <td className="px-4 py-3">
                            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-[#c9a84c]/15 text-[#8a6d1e]">{log.yearLevel}</span>
                          </td>
                          <td className="px-4 py-3 text-[var(--color-text-secondary)]">{log.section}</td>
                          <td className="px-4 py-3 text-[var(--color-text-secondary)] whitespace-nowrap">{log.date}</td>
                          <td className="px-4 py-3 text-[var(--color-text-secondary)]">{log.time}</td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                              log.status === 'Approved' ?'bg-green-100 text-green-700' :'bg-red-100 text-red-700'
                            }`}>{log.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {/* Pagination */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 py-3 border-t border-border">
                  <span className="text-xs text-[var(--color-text-secondary)]">
                    Showing {Math.min((currentPage-1)*rowsPerPage+1, sortedLogs.length)}–{Math.min(currentPage*rowsPerPage, sortedLogs.length)} of {sortedLogs.length}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setCurrentPage(p => Math.max(1, p-1))}
                      disabled={currentPage === 1}
                      className="px-3 py-1.5 rounded-lg border border-border text-xs disabled:opacity-40 hover:bg-[#1e3a5f]/5 transition-colors"
                    >Prev</button>
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      const start = Math.max(1, Math.min(currentPage-2, totalPages-4));
                      const page = start + i;
                      return (
                        <button
                          key={page}
                          onClick={() => setCurrentPage(page)}
                          className={`px-3 py-1.5 rounded-lg border text-xs transition-colors ${
                            currentPage === page
                              ? 'bg-[#1e3a5f] text-white border-[#1e3a5f]'
                              : 'border-border hover:bg-[#1e3a5f]/5'
                          }`}
                        >{page}</button>
                      );
                    })}
                    <button
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p+1))}
                      disabled={currentPage === totalPages}
                      className="px-3 py-1.5 rounded-lg border border-border text-xs disabled:opacity-40 hover:bg-[#1e3a5f]/5 transition-colors"
                    >Next</button>
                  </div>
                </div>
              </div>
            </>
          )}

          {!reportGenerated && (
            <div className="bg-white border border-dashed border-[#1e3a5f]/30 rounded-xl p-16 flex flex-col items-center justify-center text-center">
              <Icon name="DocumentChartBarIcon" size={48} variant="outline" className="text-[#1e3a5f]/30 mb-4" />
              <p className="text-[var(--color-text-secondary)] font-medium">Configure filters above and click <span className="text-[#1e3a5f] font-semibold">Generate Report</span> to view data.</p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

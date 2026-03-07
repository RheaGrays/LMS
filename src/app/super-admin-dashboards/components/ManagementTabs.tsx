'use client';

import { useState } from 'react';
import AcademicTermsTab from './AcademicTermsTab';
import DepartmentsTab from './DepartmentsTab';
import StudentRecordsTab from './StudentRecordsTab';

type TabId = 'terms' | 'departments' | 'students';

const TABS: { id: TabId; label: string }[] = [
  { id: 'terms', label: 'Academic Terms' },
  { id: 'departments', label: 'Departments' },
  { id: 'students', label: 'Student Records' },
];

export default function ManagementTabs() {
  const [activeTab, setActiveTab] = useState<TabId>('terms');

  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
      {/* Tab header */}
      <div className="border-b border-gray-100 px-5 pt-4">
        <h3 className="text-sm font-bold text-gray-800 mb-3">Data Management</h3>
        <div className="flex gap-0.5 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-xs font-semibold rounded-t-md whitespace-nowrap transition-all border-b-2 -mb-px ${
                activeTab === tab.id
                  ? 'border-red-500 text-red-600 bg-red-50/60'
                  : 'border-transparent text-gray-400 hover:text-gray-600 hover:bg-gray-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="p-5">
        {activeTab === 'terms' && <AcademicTermsTab />}
        {activeTab === 'departments' && <DepartmentsTab />}
        {activeTab === 'students' && <StudentRecordsTab />}
      </div>
    </div>
  );
}
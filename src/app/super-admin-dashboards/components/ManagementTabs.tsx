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
    <div className="bg-card border border-border rounded-lg shadow-card overflow-hidden">
      <div className="border-b border-border px-5 pt-4">
        <h3 className="font-heading font-semibold text-text-primary text-lg mb-3">Data Management</h3>
        <div className="flex gap-1 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-sm font-medium rounded-t-md whitespace-nowrap transition-standard border-b-2 -mb-px ${
                activeTab === tab.id
                  ? 'border-primary text-primary bg-primary/5' :'border-transparent text-text-secondary hover:text-text-primary hover:bg-muted'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      <div className="p-5">
        {activeTab === 'terms' && <AcademicTermsTab />}
        {activeTab === 'departments' && <DepartmentsTab />}
        {activeTab === 'students' && <StudentRecordsTab />}
      </div>
    </div>
  );
}
import React from 'react';

interface StudentFiltersProps {
  searchTerm: string;
  statusFilter: 'all' | 'pending' | 'paid';
  onSearchChange: (value: string) => void;
  onStatusChange: (value: 'all' | 'pending' | 'paid') => void;
}

const StudentFilters: React.FC<StudentFiltersProps> = ({
  searchTerm,
  statusFilter,
  onSearchChange,
  onStatusChange
}) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      {/* Search Input */}
      <div className="flex-1">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="بحث عن طالب..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Status Filter */}
      <div>
        <select
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value as 'all' | 'pending' | 'paid')}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
        >
          <option value="all">جميع الحالات</option>
          <option value="pending">معلق</option>
          <option value="paid">مدفوع</option>
        </select>
      </div>
    </div>
  );
};

export default StudentFilters;
import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Users, MoreHorizontal, Calendar } from 'lucide-react';
import { Department } from '../types/department';
import { findDepartmentPath, buildDepartmentTree } from '../utils/departmentUtils';

interface DepartmentTableViewProps {
  departments: Department[];
  onEdit?: (department: Department) => void;
  onDelete?: (department: Department) => void;
}

export const DepartmentTableView: React.FC<DepartmentTableViewProps> = ({
  departments,
  onEdit,
  onDelete,
}) => {
  const tree = buildDepartmentTree(departments);
  
  const getParentName = (department: Department): string => {
    if (!department.parentId) return '—';
    const parent = departments.find(d => d.id === department.parentId);
    return parent?.name || '—';
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (departments.length === 0) {
    return (
      <div className="text-center py-12">
        <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No departments yet</h3>
        <p className="text-gray-500">Create your first department to get started.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden shadow-soft ring-1 ring-black ring-opacity-5 rounded-lg">
      <table className="min-w-full divide-y divide-gray-200 bg-white">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Department
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Code
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Parent Department
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Employees
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Created
            </th>
            <th className="relative px-6 py-3">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {departments.map((department, index) => (
            <motion.tr
              key={department.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: index * 0.05 }}
              className="hover:bg-gray-50 transition-colors group"
            >
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="p-2 bg-primary-100 rounded-lg mr-3">
                    <Building2 className="w-4 h-4 text-primary-600" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      {department.name}
                    </div>
                    {department.description && (
                      <div className="text-sm text-gray-500 max-w-xs truncate">
                        {department.description}
                      </div>
                    )}
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 font-mono">
                  {department.code}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {getParentName(department)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center text-sm text-gray-900">
                  <Users className="w-4 h-4 text-gray-400 mr-1" />
                  {department.employeeCount}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center text-sm text-gray-500">
                  <Calendar className="w-4 h-4 text-gray-400 mr-1" />
                  {formatDate(department.createdAt)}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-200 rounded">
                  <MoreHorizontal className="w-4 h-4 text-gray-500" />
                </button>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

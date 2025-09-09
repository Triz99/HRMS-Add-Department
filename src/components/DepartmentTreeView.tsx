import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronDown, Building2, Users, MoreHorizontal } from 'lucide-react';
import { Department } from '../types/department';
import { buildDepartmentTree } from '../utils/departmentUtils';

interface DepartmentTreeViewProps {
  departments: Department[];
  onEdit?: (department: Department) => void;
  onDelete?: (department: Department) => void;
}

interface TreeNodeProps {
  department: Department;
  level: number;
  onEdit?: (department: Department) => void;
  onDelete?: (department: Department) => void;
}

const TreeNode: React.FC<TreeNodeProps> = ({ department, level, onEdit, onDelete }) => {
  const [isExpanded, setIsExpanded] = useState(level < 2);
  const hasChildren = department.children && department.children.length > 0;

  const handleToggle = () => {
    if (hasChildren) {
      setIsExpanded(!isExpanded);
    }
  };

  return (
    <div className="select-none">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.2, delay: level * 0.05 }}
        className="group"
      >
        <div
          className="flex items-center py-2 px-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
          style={{ paddingLeft: `${level * 24 + 12}px` }}
        >
          {/* Expand/Collapse Icon */}
          <div className="w-4 h-4 mr-2 flex items-center justify-center">
            {hasChildren ? (
              <button
                onClick={handleToggle}
                className="p-0.5 hover:bg-gray-200 rounded transition-colors"
              >
                {isExpanded ? (
                  <ChevronDown className="w-3 h-3 text-gray-600" />
                ) : (
                  <ChevronRight className="w-3 h-3 text-gray-600" />
                )}
              </button>
            ) : (
              <div className="w-3 h-3" />
            )}
          </div>

          {/* Department Icon */}
          <div className="p-1.5 bg-primary-100 rounded-md mr-3">
            <Building2 className="w-4 h-4 text-primary-600" />
          </div>

          {/* Department Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center">
              <h4 className="text-sm font-medium text-gray-900 truncate">
                {department.name}
              </h4>
              <span className="ml-2 px-2 py-0.5 bg-gray-100 text-xs text-gray-600 rounded-full font-mono">
                {department.code}
              </span>
            </div>
            {department.description && (
              <p className="text-xs text-gray-500 mt-0.5 truncate">
                {department.description}
              </p>
            )}
          </div>

          {/* Employee Count */}
          <div className="flex items-center text-xs text-gray-500 mr-3">
            <Users className="w-3 h-3 mr-1" />
            <span>{department.employeeCount}</span>
          </div>

          {/* Actions */}
          <div className="opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="p-1 hover:bg-gray-200 rounded transition-colors">
              <MoreHorizontal className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Children */}
      <AnimatePresence>
        {hasChildren && isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            {department.children!.map((child) => (
              <TreeNode
                key={child.id}
                department={child}
                level={level + 1}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const DepartmentTreeView: React.FC<DepartmentTreeViewProps> = ({
  departments,
  onEdit,
  onDelete,
}) => {
  const tree = buildDepartmentTree(departments);

  if (tree.length === 0) {
    return (
      <div className="text-center py-12">
        <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No departments yet</h3>
        <p className="text-gray-500">Create your first department to get started.</p>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {tree.map((department) => (
        <TreeNode
          key={department.id}
          department={department}
          level={0}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

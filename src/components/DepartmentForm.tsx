import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2 } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Select } from './ui/Select';
import { Department, DepartmentFormData } from '../types/department';
import { validateDepartmentForm } from '../utils/departmentUtils';

interface DepartmentFormProps {
  departments: Department[];
  onSubmit: (data: DepartmentFormData) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

export const DepartmentForm: React.FC<DepartmentFormProps> = ({
  departments,
  onSubmit,
  onCancel,
  loading = false,
}) => {
  const [formData, setFormData] = useState<DepartmentFormData>({
    name: '',
    code: '',
    parentId: '',
    description: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isValidating, setIsValidating] = useState(false);

  const handleInputChange = (field: keyof DepartmentFormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const value = e.target.value;
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsValidating(true);

    const validation = validateDepartmentForm(formData, departments);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      setIsValidating(false);
      return;
    }

    try {
      await onSubmit(formData);
    } catch (error) {
      console.error('Failed to create department:', error);
    }
    
    setIsValidating(false);
  };

  const parentOptions = departments
    .filter(dept => !dept.parentId) // Only root departments can be parents
    .map(dept => ({
      value: dept.id,
      label: dept.name,
    }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6"
    >
      <div className="flex items-center mb-6">
        <div className="p-2 bg-primary-100 rounded-lg mr-3">
          <Building2 className="w-5 h-5 text-primary-600" />
        </div>
        <div>
          <h3 className="text-sm font-medium text-gray-600">Create New</h3>
          <p className="text-lg font-semibold text-gray-900">Department</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Department Name *"
            value={formData.name}
            onChange={handleInputChange('name')}
            error={errors.name}
            placeholder="e.g. Human Resources"
            required
          />
          
          <Input
            label="Department Code *"
            value={formData.code}
            onChange={handleInputChange('code')}
            error={errors.code}
            placeholder="e.g. HR"
            required
            style={{ textTransform: 'uppercase' }}
          />
        </div>

        <Select
          label="Parent Department"
          value={formData.parentId}
          onChange={handleInputChange('parentId')}
          options={parentOptions}
          placeholder="Select parent department (optional)"
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            value={formData.description}
            onChange={handleInputChange('description')}
            placeholder="Brief description of the department's role and responsibilities"
            rows={3}
            className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors resize-none"
          />
        </div>

        <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={loading || isValidating}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            loading={loading || isValidating}
            disabled={!formData.name || !formData.code}
          >
            Create Department
          </Button>
        </div>
      </form>
    </motion.div>
  );
};

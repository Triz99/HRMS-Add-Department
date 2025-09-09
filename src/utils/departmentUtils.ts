import { Department } from '../types/department';

export const buildDepartmentTree = (departments: Department[]): Department[] => {
  const departmentMap = new Map<string, Department>();
  const roots: Department[] = [];

  // Create a map of all departments
  departments.forEach(dept => {
    departmentMap.set(dept.id, { ...dept, children: [] });
  });

  // Build the tree structure
  departments.forEach(dept => {
    const department = departmentMap.get(dept.id)!;
    
    if (dept.parentId && departmentMap.has(dept.parentId)) {
      const parent = departmentMap.get(dept.parentId)!;
      if (!parent.children) parent.children = [];
      parent.children.push(department);
    } else {
      roots.push(department);
    }
  });

  return roots;
};

export const validateDepartmentForm = (
  data: { name: string; code: string; parentId?: string },
  existingDepartments: Department[]
): { isValid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {};

  // Name validation
  if (!data.name.trim()) {
    errors.name = 'Department name is required';
  } else if (existingDepartments.some(dept => 
    dept.name.toLowerCase() === data.name.toLowerCase()
  )) {
    errors.name = 'Department name already exists';
  }

  // Code validation
  if (!data.code.trim()) {
    errors.code = 'Department code is required';
  } else if (!/^[A-Z0-9_-]+$/i.test(data.code)) {
    errors.code = 'Code can only contain letters, numbers, hyphens, and underscores';
  } else if (existingDepartments.some(dept => 
    dept.code.toLowerCase() === data.code.toLowerCase()
  )) {
    errors.code = 'Department code already exists';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const findDepartmentPath = (
  departments: Department[], 
  targetId: string
): string[] => {
  const findPath = (depts: Department[], target: string, path: string[] = []): string[] => {
    for (const dept of depts) {
      const newPath = [...path, dept.name];
      if (dept.id === target) {
        return newPath;
      }
      if (dept.children && dept.children.length > 0) {
        const result = findPath(dept.children, target, newPath);
        if (result.length > 0) return result;
      }
    }
    return [];
  };

  return findPath(departments, targetId);
};

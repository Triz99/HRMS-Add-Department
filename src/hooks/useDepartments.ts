import { useState, useEffect } from 'react';
import { faker } from '@faker-js/faker';
import { Department, DepartmentFormData } from '../types/department';

// Mock data generator
const generateMockDepartments = (): Department[] => {
  const departments: Department[] = [];
  
  // Root departments
  const rootDepts = [
    { name: 'Engineering', code: 'ENG' },
    { name: 'Human Resources', code: 'HR' },
    { name: 'Sales', code: 'SALES' },
    { name: 'Marketing', code: 'MKT' },
    { name: 'Finance', code: 'FIN' },
  ];

  rootDepts.forEach((dept, index) => {
    departments.push({
      id: faker.string.uuid(),
      name: dept.name,
      code: dept.code,
      description: faker.company.catchPhrase(),
      employeeCount: faker.number.int({ min: 10, max: 50 }),
      createdAt: faker.date.recent({ days: 30 }).toISOString(),
    });
  });

  // Sub-departments
  const subDepts = [
    { name: 'Frontend Development', code: 'ENG-FE', parentIndex: 0 },
    { name: 'Backend Development', code: 'ENG-BE', parentIndex: 0 },
    { name: 'DevOps', code: 'ENG-DEVOPS', parentIndex: 0 },
    { name: 'Recruitment', code: 'HR-REC', parentIndex: 1 },
    { name: 'Employee Relations', code: 'HR-ER', parentIndex: 1 },
    { name: 'Inside Sales', code: 'SALES-IN', parentIndex: 2 },
    { name: 'Field Sales', code: 'SALES-FIELD', parentIndex: 2 },
    { name: 'Digital Marketing', code: 'MKT-DIG', parentIndex: 3 },
    { name: 'Content Marketing', code: 'MKT-CONTENT', parentIndex: 3 },
  ];

  subDepts.forEach(dept => {
    departments.push({
      id: faker.string.uuid(),
      name: dept.name,
      code: dept.code,
      parentId: departments[dept.parentIndex].id,
      description: faker.company.catchPhrase(),
      employeeCount: faker.number.int({ min: 3, max: 15 }),
      createdAt: faker.date.recent({ days: 20 }).toISOString(),
    });
  });

  return departments;
};

export const useDepartments = () => {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setDepartments(generateMockDepartments());
      setLoading(false);
    }, 1000);
  }, []);

  const addDepartment = async (data: DepartmentFormData): Promise<Department> => {
    const newDepartment: Department = {
      id: faker.string.uuid(),
      name: data.name,
      code: data.code,
      parentId: data.parentId,
      description: data.description,
      employeeCount: 0,
      createdAt: new Date().toISOString(),
    };

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    setDepartments(prev => [...prev, newDepartment]);
    return newDepartment;
  };

  const deleteDepartment = async (id: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    setDepartments(prev => prev.filter(dept => dept.id !== id));
  };

  return {
    departments,
    loading,
    addDepartment,
    deleteDepartment,
  };
};

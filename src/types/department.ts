export interface Department {
  id: string;
  name: string;
  code: string;
  parentId?: string;
  description?: string;
  employeeCount: number;
  createdAt: string;
  children?: Department[];
}

export interface DepartmentFormData {
  name: string;
  code: string;
  parentId?: string;
  description?: string;
}

export type ViewMode = 'table' | 'tree';

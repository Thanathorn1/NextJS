import { create } from "zustand";

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  address: string;
  phone: string;
  school: string;
  gpa: number;
  talent: string;
  reason: string;
  faculty: string;
  university: string;
  image?: string;       // สำหรับเก็บ URL รูป
  achievements?: string[];
}

interface StudentStore {
  students: Student[];
  addStudent: (student: Student) => void;
}

export const useStudentStore = create<StudentStore>((set) => ({
  students: [],
  addStudent: (student) =>
    set((state) => ({ students: [...state.students, student] })),
}));

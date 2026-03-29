import { Student, Teacher, FeeRecord, AppState, SchoolInfo } from '../types';

const STORAGE_KEY = 'jamia_hassan_school_data';

const defaultSchoolInfo: SchoolInfo = {
  name: 'Jamia Hassan Bin Sabit (RZ.)',
  address: 'Wadi-e-Aman Eidgah Mohalla, Ekhatha, Madhubani Bihar',
  phoneNumber: '+91-XXXXXXXXXX'
};

export class LocalDatabase {
  private static getStoredData(): AppState {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
    return {
      students: [],
      teachers: [],
      feeRecords: [],
      schoolInfo: defaultSchoolInfo
    };
  }

  private static saveData(data: AppState): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  // Student operations
  static getAllStudents(): Student[] {
    return this.getStoredData().students;
  }

  static addStudent(student: Omit<Student, 'id' | 'rollNumber'>): Student {
    const data = this.getStoredData();
    const rollNumber = this.generateRollNumber(student.className, student.sessionYear);
    const newStudent: Student = {
      ...student,
      id: this.generateId(),
      rollNumber,
      totalFees: student.fees + student.hostelFees
    };
    data.students.push(newStudent);
    this.saveData(data);
    return newStudent;
  }

  static updateStudent(id: string, updates: Partial<Student>): Student | null {
    const data = this.getStoredData();
    const index = data.students.findIndex(s => s.id === id);
    if (index === -1) return null;
    
    data.students[index] = { ...data.students[index], ...updates };
    if (updates.fees !== undefined || updates.hostelFees !== undefined) {
      data.students[index].totalFees = data.students[index].fees + data.students[index].hostelFees;
    }
    this.saveData(data);
    return data.students[index];
  }

  static deleteStudent(id: string): boolean {
    const data = this.getStoredData();
    const index = data.students.findIndex(s => s.id === id);
    if (index === -1) return false;
    
    data.students.splice(index, 1);
    this.saveData(data);
    return true;
  }

  // Teacher operations
  static getAllTeachers(): Teacher[] {
    return this.getStoredData().teachers;
  }

  static addTeacher(teacher: Omit<Teacher, 'id'>): Teacher {
    const data = this.getStoredData();
    const newTeacher: Teacher = {
      ...teacher,
      id: this.generateId()
    };
    data.teachers.push(newTeacher);
    this.saveData(data);
    return newTeacher;
  }

  static updateTeacher(id: string, updates: Partial<Teacher>): Teacher | null {
    const data = this.getStoredData();
    const index = data.teachers.findIndex(t => t.id === id);
    if (index === -1) return null;
    
    data.teachers[index] = { ...data.teachers[index], ...updates };
    this.saveData(data);
    return data.teachers[index];
  }

  static deleteTeacher(id: string): boolean {
    const data = this.getStoredData();
    const index = data.teachers.findIndex(t => t.id === id);
    if (index === -1) return false;
    
    data.teachers.splice(index, 1);
    this.saveData(data);
    return true;
  }

  // Fee operations
  static getAllFeeRecords(): FeeRecord[] {
    return this.getStoredData().feeRecords;
  }

  static addFeeRecord(feeRecord: Omit<FeeRecord, 'id'>): FeeRecord {
    const data = this.getStoredData();
    const newFeeRecord: FeeRecord = {
      ...feeRecord,
      id: this.generateId()
    };
    data.feeRecords.push(newFeeRecord);
    this.saveData(data);
    return newFeeRecord;
  }

  static updateFeeRecord(id: string, updates: Partial<FeeRecord>): FeeRecord | null {
    const data = this.getStoredData();
    const index = data.feeRecords.findIndex(f => f.id === id);
    if (index === -1) return null;
    
    data.feeRecords[index] = { ...data.feeRecords[index], ...updates };
    this.saveData(data);
    return data.feeRecords[index];
  }

  // Utility functions
  private static generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  private static generateRollNumber(className: string, sessionYear: string): string {
    const data = this.getStoredData();
    const classStudents = data.students.filter(s => s.className === className && s.sessionYear === sessionYear);
    const nextNumber = classStudents.length + 1;
    return `JHS${sessionYear.slice(-2)}${className.toUpperCase()}${nextNumber.toString().padStart(3, '0')}`;
  }

  // Search and filter
  static searchStudents(query: string): Student[] {
    const students = this.getAllStudents();
    const lowerQuery = query.toLowerCase();
    return students.filter(s => 
      s.firstName.toLowerCase().includes(lowerQuery) ||
      s.lastName.toLowerCase().includes(lowerQuery) ||
      s.rollNumber.toLowerCase().includes(lowerQuery) ||
      s.className.toLowerCase().includes(lowerQuery)
    );
  }

  static getStudentsByClass(className: string): Student[] {
    return this.getAllStudents().filter(s => s.className === className);
  }

  static getFeeRecordsByStudent(studentId: string): FeeRecord[] {
    return this.getAllFeeRecords().filter(f => f.studentId === studentId);
  }

  // Export data
  static exportAllData(): AppState {
    return this.getStoredData();
  }

  // Import data
  static importData(data: Partial<AppState>): void {
    const currentData = this.getStoredData();
    const mergedData = { ...currentData, ...data };
    this.saveData(mergedData);
  }

  // Clear all data
  static clearAllData(): void {
    localStorage.removeItem(STORAGE_KEY);
  }
}

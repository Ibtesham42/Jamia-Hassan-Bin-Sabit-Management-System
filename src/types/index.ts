export interface Student {
  id: string;
  rollNumber: string;
  firstName: string;
  lastName: string;
  fatherName: string;
  motherName: string;
  dateOfBirth: string;
  aadharNumber: string;
  gender: 'Male' | 'Female' | 'Other';
  phoneNumber: string;
  additionalPhoneNumber?: string;
  address: string;
  pincode: string;
  className: string;
  sessionYear: string;
  fees: number;
  hostelFees: number;
  totalFees: number;
  admissionDate: string;
  status: 'Active' | 'Inactive';
}

export interface Teacher {
  id: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  address: string;
  monthlySalary: number;
  joiningDate: string;
  status: 'Active' | 'Inactive';
}

export interface FeeRecord {
  id: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  className: string;
  monthlyFees: number;
  hostelFees: number;
  totalFees: number;
  paymentMode: 'Cash' | 'Online' | 'Bank';
  transactionId?: string;
  bankDetails?: string;
  paymentDate: string;
  month: string;
  year: string;
  status: 'Paid' | 'Pending' | 'Partial';
}

export interface SchoolInfo {
  name: string;
  address: string;
  phoneNumber: string;
  email?: string;
}

export interface AppState {
  students: Student[];
  teachers: Teacher[];
  feeRecords: FeeRecord[];
  schoolInfo: SchoolInfo;
}

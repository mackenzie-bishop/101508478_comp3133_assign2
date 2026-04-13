export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  department: string;
  position: string;
  salary: number;
  dateOfJoining?: string;
  profilePicture?: string;
  createdAt?: string;
  updatedAt?: string;
}

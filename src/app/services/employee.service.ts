import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  employees: any[] = [
    {
      employeeId: 'EMP101',
      name: 'anita sharma',
      department: 'hr',
      salary: 45000,
      email: 'anita.sharma@example.com',
    },
    {
      employeeId: 'EMP102',
      name: 'rohan verma',
      department: 'it',
      salary: 68000,
      email: 'rohan.verma@example.com',
    },
    {
      employeeId: 'EMP103',
      name: 'meera nair',
      department: 'finance',
      salary: 72000,
      email: 'meera.nair@example.com',
    },
  ];
  selectedEmployee: any = null;
  isEditMode: boolean = false;

  getEmployees() {
    return this.employees;
  }

  addEmployee(employee: any) {
    this.employees.push(employee);
  }

  updateEmployee(updatedEmployee: any) {
    for (let i = 0; i < this.employees.length; i++) {
      if (this.employees[i].employeeId == updatedEmployee.employeeId) {
        this.employees[i] = updatedEmployee;
      }
    }
  }

  deleteEmployee(employeeId: string) {
    this.employees = this.employees.filter((employee) => employee.employeeId != employeeId);
  }
}

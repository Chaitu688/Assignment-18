import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DepartmentFilterPipe } from '../pipes/department-filter.pipe';
import { EmployeeService } from '../services/employee.service';

@Component({
  selector: 'app-employee-list',
  imports: [CommonModule, FormsModule, DepartmentFilterPipe],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList {
  selectedDepartment = '';

  constructor(private _employeeService: EmployeeService) {}

  getEmployees() {
    return this._employeeService.getEmployees();
  }

  getDepartments() {
    let departments = this._employeeService.getEmployees().map((employee) => employee.department);
    return [...new Set(departments)];
  }

  editEmployee(employee: any) {
    this._employeeService.selectedEmployee = { ...employee };
    this._employeeService.isEditMode = true;
  }

  deleteEmployee(employeeId: string) {
    this._employeeService.deleteEmployee(employeeId);
  }
}

import { Component, DoCheck } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../services/employee.service';

@Component({
  selector: 'app-employee-form',
  imports: [FormsModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeForm implements DoCheck {
  employeeObj: any = {
    employeeId: '',
    name: '',
    department: '',
    salary: '',
    email: '',
  };

  constructor(private _employeeService: EmployeeService) {}

  ngDoCheck() {
    if (this._employeeService.selectedEmployee) {
      this.employeeObj = { ...this._employeeService.selectedEmployee };
      this._employeeService.selectedEmployee = null;
    }
  }

  onSubmit() {
    this.employeeObj.salary = Number(this.employeeObj.salary);

    if (this._employeeService.isEditMode) {
      this._employeeService.updateEmployee(this.employeeObj);
      this._employeeService.isEditMode = false;
    }
    else {
      this._employeeService.addEmployee({ ...this.employeeObj });
    }

    this.clearForm();
  }

  onCancel() {
    this._employeeService.isEditMode = false;
    this.clearForm();
  }

  clearForm() {
    this.employeeObj = {
      employeeId: '',
      name: '',
      department: '',
      salary: '',
      email: '',
    };
  }

  getEditMode() {
    return this._employeeService.isEditMode;
  }
}

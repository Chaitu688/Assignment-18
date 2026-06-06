import { Component } from '@angular/core';
import { EmployeeForm } from './employee-form/employee-form';
import { EmployeeList } from './employee-list/employee-list';

@Component({
  selector: 'app-root',
  imports: [EmployeeForm, EmployeeList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}

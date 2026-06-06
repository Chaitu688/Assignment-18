import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'departmentFilter',
})
export class DepartmentFilterPipe implements PipeTransform {
  transform(employees: any[], selectedDepartment: string) {
    if (!selectedDepartment) {
      return employees;
    }
    return employees.filter((employee) => employee.department.toLowerCase() == selectedDepartment.toLowerCase());
  }
}

import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { EmployeeService } from '../../core/services/employee.service';
import { Employee } from '../../models/employee.model';
import { NavbarComponent } from '../../shared/navbar/navbar.component';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, NavbarComponent],
  templateUrl: './employee-list.component.html'
})
export class EmployeeListComponent {
  private employeeService = inject(EmployeeService);

  employees: Employee[] = [];
  department = '';
  position = '';
  loading = false;
  error = '';

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.loading = true;
    this.employeeService.getEmployees({
      department: this.department || undefined,
      position: this.position || undefined
    }).subscribe({
      next: (data) => {
        this.employees = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load employees';
        this.loading = false;
      }
    });
  }

  clearFilters(): void {
    this.department = '';
    this.position = '';
    this.loadEmployees();
  }

  deleteEmployee(id: string): void {
    if (!confirm('Delete this employee?')) return;
    this.employeeService.deleteEmployee(id).subscribe({
      next: () => this.loadEmployees(),
      error: () => alert('Delete failed')
    });
  }
}

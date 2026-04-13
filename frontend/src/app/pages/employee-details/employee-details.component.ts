import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EmployeeService } from '../../core/services/employee.service';
import { Employee } from '../../models/employee.model';
import { NavbarComponent } from '../../shared/navbar/navbar.component';

@Component({
  selector: 'app-employee-details',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent],
  templateUrl: './employee-details.component.html'
})
export class EmployeeDetailsComponent {
  private route = inject(ActivatedRoute);
  private employeeService = inject(EmployeeService);

  employee?: Employee;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.employeeService.getEmployee(id).subscribe(employee => this.employee = employee);
  }
}

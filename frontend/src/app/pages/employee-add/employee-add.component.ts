import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EmployeeService } from '../../core/services/employee.service';
import { NavbarComponent } from '../../shared/navbar/navbar.component';

@Component({
  selector: 'app-employee-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NavbarComponent],
  templateUrl: './employee-add.component.html'
})
export class EmployeeAddComponent {
  private fb = inject(FormBuilder);
  private employeeService = inject(EmployeeService);
  private router = inject(Router);

  loading = false;
  error = '';
  selectedFile: File | null = null;

  form = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    department: ['', Validators.required],
    position: ['', Validators.required],
    salary: [0, [Validators.required, Validators.min(1)]],
    dateOfJoining: ['']
  });

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.selectedFile = input.files?.[0] || null;
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;

    const saveEmployee = (profilePicture?: string) => {
      const formValue = this.form.getRawValue();

      const payload = {
        firstName: formValue.firstName || undefined,
        lastName: formValue.lastName || undefined,
        email: formValue.email || undefined,
        phone: formValue.phone || undefined,
        department: formValue.department || undefined,
        position: formValue.position || undefined,
        salary: formValue.salary ?? undefined,
        dateOfJoining: formValue.dateOfJoining || undefined,
        profilePicture: profilePicture || undefined
      };

      this.employeeService.addEmployee(payload).subscribe({
        next: () => this.router.navigate(['/employees']),
        error: () => {
          this.error = 'Failed to add employee';
          this.loading = false;
        }
      });
    };

    if (this.selectedFile) {
      this.employeeService.uploadImage(this.selectedFile).subscribe({
        next: (res) => saveEmployee(res.imageUrl),
        error: () => {
          this.error = 'Image upload failed';
          this.loading = false;
        }
      });
    } else {
      saveEmployee();
    }
  }
}
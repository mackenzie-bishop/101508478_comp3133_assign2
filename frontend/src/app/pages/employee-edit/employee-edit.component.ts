import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../../core/services/employee.service';
import { NavbarComponent } from '../../shared/navbar/navbar.component';

@Component({
  selector: 'app-employee-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NavbarComponent],
  templateUrl: './employee-edit.component.html'
})
export class EmployeeEditComponent {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private employeeService = inject(EmployeeService);

  id = this.route.snapshot.paramMap.get('id') || '';
  loading = false;
  selectedFile: File | null = null;

  form = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    department: ['', Validators.required],
    position: ['', Validators.required],
    salary: [0, [Validators.required, Validators.min(1)]],
    dateOfJoining: [''],
    profilePicture: ['']
  });

  ngOnInit(): void {
    this.employeeService.getEmployee(this.id).subscribe(employee => this.form.patchValue(employee));
  }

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

    const save = (uploadedProfilePicture?: string) => {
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
        profilePicture: uploadedProfilePicture || formValue.profilePicture || undefined
      };

      this.employeeService.updateEmployee(this.id, payload).subscribe({
        next: () => this.router.navigate(['/employees']),
        error: () => this.loading = false
      });
    };

    if (this.selectedFile) {
      this.employeeService.uploadImage(this.selectedFile).subscribe({
        next: (res) => save(res.imageUrl),
        error: () => this.loading = false
      });
    } else {
      save();
    }
  }
}

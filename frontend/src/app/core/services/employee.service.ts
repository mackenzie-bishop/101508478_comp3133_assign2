import { Injectable, inject } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Employee } from '../../models/employee.model';
import {
  ADD_EMPLOYEE_MUTATION,
  DELETE_EMPLOYEE_MUTATION,
  GET_EMPLOYEE_QUERY,
  GET_EMPLOYEES_QUERY,
  UPDATE_EMPLOYEE_MUTATION
} from '../../graphql/operations';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private apollo = inject(Apollo);
  private http = inject(HttpClient);

  getEmployees(filters?: { department?: string; position?: string }): Observable<Employee[]> {
    return this.apollo.watchQuery<{ employees: Employee[] }>({
      query: GET_EMPLOYEES_QUERY,
      variables: {
        department: filters?.department || null,
        position: filters?.position || null
      },
      fetchPolicy: 'network-only'
    }).valueChanges.pipe(map(result => result.data.employees));
  }

  getEmployee(id: string): Observable<Employee> {
    return this.apollo.watchQuery<{ employee: Employee }>({
      query: GET_EMPLOYEE_QUERY,
      variables: { id },
      fetchPolicy: 'network-only'
    }).valueChanges.pipe(map(result => result.data.employee));
  }

  addEmployee(input: Partial<Employee>): Observable<Employee> {
    return this.apollo.mutate<{ addEmployee: Employee }>({
      mutation: ADD_EMPLOYEE_MUTATION,
      variables: { input },
      refetchQueries: [{ query: GET_EMPLOYEES_QUERY }]
    }).pipe(map(result => result.data!.addEmployee));
  }

  updateEmployee(id: string, input: Partial<Employee>): Observable<Employee> {
    return this.apollo.mutate<{ updateEmployee: Employee }>({
      mutation: UPDATE_EMPLOYEE_MUTATION,
      variables: { id, input },
      refetchQueries: [{ query: GET_EMPLOYEES_QUERY }]
    }).pipe(map(result => result.data!.updateEmployee));
  }

  deleteEmployee(id: string): Observable<string> {
    return this.apollo.mutate<{ deleteEmployee: string }>({
      mutation: DELETE_EMPLOYEE_MUTATION,
      variables: { id },
      refetchQueries: [{ query: GET_EMPLOYEES_QUERY }]
    }).pipe(map(result => result.data!.deleteEmployee));
  }

  uploadImage(file: File): Observable<{ imageUrl: string }> {
    const formData = new FormData();
    formData.append('image', file);
    return this.http.post<{ imageUrl: string }>(environment.uploadUrl, formData);
  }
}

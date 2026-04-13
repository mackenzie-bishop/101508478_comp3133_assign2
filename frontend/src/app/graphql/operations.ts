import { gql } from 'apollo-angular';

export const SIGNUP_MUTATION = gql`
  mutation Signup($input: SignupInput!) {
    signup(input: $input) {
      token
      user {
        id
        username
        email
      }
    }
  }
`;

export const LOGIN_MUTATION = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      token
      user {
        id
        username
        email
      }
    }
  }
`;

export const GET_EMPLOYEES_QUERY = gql`
  query Employees($department: String, $position: String) {
    employees(department: $department, position: $position) {
      id
      firstName
      lastName
      email
      phone
      department
      position
      salary
      dateOfJoining
      profilePicture
      createdAt
      updatedAt
    }
  }
`;

export const GET_EMPLOYEE_QUERY = gql`
  query Employee($id: ID!) {
    employee(id: $id) {
      id
      firstName
      lastName
      email
      phone
      department
      position
      salary
      dateOfJoining
      profilePicture
      createdAt
      updatedAt
    }
  }
`;

export const ADD_EMPLOYEE_MUTATION = gql`
  mutation AddEmployee($input: EmployeeInput!) {
    addEmployee(input: $input) {
      id
      firstName
      lastName
    }
  }
`;

export const UPDATE_EMPLOYEE_MUTATION = gql`
  mutation UpdateEmployee($id: ID!, $input: EmployeeUpdateInput!) {
    updateEmployee(id: $id, input: $input) {
      id
      firstName
      lastName
    }
  }
`;

export const DELETE_EMPLOYEE_MUTATION = gql`
  mutation DeleteEmployee($id: ID!) {
    deleteEmployee(id: $id)
  }
`;

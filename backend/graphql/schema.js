const { buildSchema } = require('graphql');

module.exports = buildSchema(`
  type User {
    id: ID!
    username: String!
    email: String!
    createdAt: String
    updatedAt: String
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type Employee {
    id: ID!
    firstName: String!
    lastName: String!
    email: String!
    phone: String
    department: String!
    position: String!
    salary: Float!
    dateOfJoining: String
    profilePicture: String
    createdAt: String
    updatedAt: String
  }

  input SignupInput {
    username: String!
    email: String!
    password: String!
  }

  input LoginInput {
    email: String!
    password: String!
  }

  input EmployeeInput {
    firstName: String!
    lastName: String!
    email: String!
    phone: String
    department: String!
    position: String!
    salary: Float!
    dateOfJoining: String
    profilePicture: String
  }

  input EmployeeUpdateInput {
    firstName: String
    lastName: String
    email: String
    phone: String
    department: String
    position: String
    salary: Float
    dateOfJoining: String
    profilePicture: String
  }

  type Query {
    me: User
    employees(department: String, position: String): [Employee!]!
    employee(id: ID!): Employee
  }

  type Mutation {
    signup(input: SignupInput!): AuthPayload!
    login(input: LoginInput!): AuthPayload!
    addEmployee(input: EmployeeInput!): Employee!
    updateEmployee(id: ID!, input: EmployeeUpdateInput!): Employee!
    deleteEmployee(id: ID!): String!
  }
`);

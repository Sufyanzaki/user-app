import { gql } from "@apollo/client";

export const ADD_USER_MUTATION = gql`
  mutation(
  $name: String!
  $role: String!
  $status: String!
  $creation: Date!
  $email: String!
) {
  createUser(
    name: $name
    role: $role
    email: $email
    creation: $creation
    status: $status
  ) {
    name
    role
    email
    status
    creation
    id
  }
}
`;

export const EDIT_USER_MUTATION = gql`
  mutation(
    $id: ID!
    $name: String
    $email: String
    $role: String
    $status: String
  ) {
    updateUser(
      id: $id
      name: $name
      email: $email
      role: $role
      status: $status
    ) {
      id
      name
      email
      role
      status
      creation
    }
  }
`;

export const DELETE_USER_MUTATION = gql`
  mutation ($id: ID!) {
    deleteUser(id: $id){
        id
    }
  }
`;

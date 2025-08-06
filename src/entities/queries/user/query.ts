import { gql } from '@apollo/client';

export const GET_USERS = gql`
  query{
  allUsers{
  id,
    role,
    email,
    name,
    creation,
    status
}
}
`;

export const GET_USER = gql`
  query ($id: ID!) {
  User(id: $id) {
    id
    name
    email
    role
    status
    creation
  }
}
`;
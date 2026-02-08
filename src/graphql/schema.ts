import { gql } from 'graphql-tag';

export const typeDefs = gql`
  type Query {
    hello(name: String): String!
    user(id: ID!): User
    users: [User!]!
  }

  type Mutation {
    createUser(name: String!, email: String!): User!
  }

  type User {
    id: ID!
    name: String!
    email: String!
    createdAt: String!
  }
`;


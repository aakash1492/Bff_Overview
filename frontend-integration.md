# Frontend Integration Guide

This guide shows how to connect your React/Next.js app to this BFF.

## Option 1: Using REST API (Recommended)

Traditional REST API with TypeScript types shared via `client.d.ts`.

### Setup API Client

Create `lib/api.ts` in your frontend:

```typescript
import type { User, CreateUserInput, HelloResponse } from '../bff/src/types/client';

const API_BASE_URL = 'http://localhost:4000/api';

export const api = {
  // GET /api/users
  getUsers: async (): Promise<User[]> => {
    const response = await fetch(`${API_BASE_URL}/users`);
    if (!response.ok) throw new Error('Failed to fetch users');
    return response.json();
  },

  // GET /api/users/:id
  getUser: async (id: string): Promise<User> => {
    const response = await fetch(`${API_BASE_URL}/users/${id}`);
    if (!response.ok) throw new Error('Failed to fetch user');
    return response.json();
  },

  // POST /api/users
  createUser: async (input: CreateUserInput): Promise<User> => {
    const response = await fetch(`${API_BASE_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    if (!response.ok) throw new Error('Failed to create user');
    return response.json();
  },

  // GET /api/hello?name=World
  hello: async (name?: string): Promise<HelloResponse> => {
    const url = new URL(`${API_BASE_URL}/hello`);
    if (name) url.searchParams.set('name', name);
    const response = await fetch(url.toString());
    if (!response.ok) throw new Error('Failed to fetch hello');
    return response.json();
  },
};
```

### Usage in React Components with React Query

```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import type { CreateUserInput } from '../bff/src/types/client';

function UsersComponent() {
  const queryClient = useQueryClient();

  // Fetch users
  const { data: users, isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: api.getUsers,
  });

  // Create user mutation
  const createUser = useMutation({
    mutationFn: (input: CreateUserInput) => api.createUser(input),
    onSuccess: () => {
      // Invalidate and refetch users
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });

  // Hello query
  const { data: hello } = useQuery({
    queryKey: ['hello', 'World'],
    queryFn: () => api.hello('World'),
  });

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      <p>{hello?.greeting}</p>
      <h2>Users</h2>
      {users?.map(user => (
        <div key={user.id}>
          <p>{user.name} - {user.email}</p>
        </div>
      ))}
      <button
        onClick={() =>
          createUser.mutate({ name: 'John Doe', email: 'john@example.com' })
        }
      >
        Create User
      </button>
    </div>
  );
}
```

### Usage with Next.js App Router

```typescript
// app/users/page.tsx
import { api } from '@/lib/api';

export default async function UsersPage() {
  const users = await api.getUsers();

  return (
    <div>
      <h1>Users</h1>
      {users.map(user => (
        <div key={user.id}>
          <p>{user.name} - {user.email}</p>
        </div>
      ))}
    </div>
  );
}
```

## Option 2: Using GraphQL

### Installation

```bash
npm install @apollo/client graphql
```

### Setup Apollo Client

Create `lib/apollo.ts` in your frontend:

```typescript
import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';

export const apolloClient = new ApolloClient({
  link: createHttpLink({
    uri: 'http://localhost:4000/graphql',
  }),
  cache: new InMemoryCache(),
});
```

### Generate Types (Optional but Recommended)

In your frontend project, install GraphQL Code Generator:

```bash
npm install -D @graphql-codegen/cli @graphql-codegen/typescript @graphql-codegen/typescript-operations @graphql-codegen/typescript-react-apollo
```

Create `codegen.yml` in your frontend:

```yaml
schema: 'http://localhost:4000/graphql'
documents: 'src/**/*.graphql'
generates:
  src/generated/graphql.ts:
    plugins:
      - 'typescript'
      - 'typescript-operations'
      - 'typescript-react-apollo'
```

### Usage with Generated Types

```typescript
import { useQuery, useMutation } from '@apollo/client';
import { gql } from '@apollo/client';
import type { GetUsersQuery, CreateUserMutation } from '@/generated/graphql';

const GET_USERS = gql`
  query GetUsers {
    users {
      id
      name
      email
    }
  }
`;

const CREATE_USER = gql`
  mutation CreateUser($name: String!, $email: String!) {
    createUser(name: $name, email: $email) {
      id
      name
      email
    }
  }
`;

function UsersComponent() {
  const { data, loading } = useQuery<GetUsersQuery>(GET_USERS);
  const [createUser] = useMutation<CreateUserMutation>(CREATE_USER);

  return (
    <div>
      {data?.users.map(user => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  );
}
```

## Type Sharing Pattern (client.d.ts)

The `client.d.ts` file pattern you mentioned is commonly used to:

1. **Export backend types** that the frontend needs
2. **Re-export generated types** from code generators (like GraphQL Code Generator)
3. **Define shared domain models** used by both backend and frontend

In this BFF:
- `src/types/client.d.ts` exports all types the frontend needs
- GraphQL types are generated and re-exported
- REST API types are manually defined TypeScript interfaces

Your frontend can import types like:
```typescript
import type { User, CreateUserInput } from '../bff/src/types/client';
```

This provides full type safety when calling REST APIs through TypeScript interfaces shared via `client.d.ts`.

# Backend for Frontend (BFF)

A TypeScript BFF server supporting both GraphQL and REST APIs, designed to connect with React/Next.js applications.

## Tech Stack

- **Runtime**: Node.js with TypeScript
- **REST API**: Express.js with TypeScript
- **GraphQL API**: Apollo Server
- **Type Generation**: GraphQL Code Generator

## Features

- ✅ REST APIs with Express.js
- ✅ GraphQL API with Apollo Server
- ✅ TypeScript type generation for frontend
- ✅ Shared types between backend and frontend via `client.d.ts`

## Setup

1. Install dependencies:
```bash
npm install
```

2. Generate GraphQL types:
```bash
npm run codegen
```

3. Start development server:
```bash
npm run dev
```

## API Endpoints

- **GraphQL**: `http://localhost:4000/graphql`
- **REST API**: `http://localhost:4000/api`

### REST API Examples

- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create a new user
- `GET /api/hello?name=World` - Hello endpoint

## Frontend Integration

See `frontend-integration.md` for detailed examples on how to connect your React/Next.js app.

### Quick Start

Import types from `client.d.ts`:

```typescript
import type { User, CreateUserInput } from '../bff/src/types/client';

async function fetchUsers(): Promise<User[]> {
  const response = await fetch('http://localhost:4000/api/users');
  return response.json();
}
```

## Type Sharing

The `client.d.ts` pattern exports:
- **GraphQL types**: Generated from GraphQL schema via GraphQL Code Generator
- **REST API types**: Manually defined TypeScript interfaces
- **Shared domain models**: Types used by both backend and frontend

Your frontend can import these types for full type safety.


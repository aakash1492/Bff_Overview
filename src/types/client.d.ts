/**
 * This file exports types that can be shared with the frontend.
 * 
 * This pattern (client.d.ts) is commonly used to:
 * - Export backend types for frontend type safety
 * - Re-export generated types from GraphQL Code Generator
 * - Define shared domain models used by both backend and frontend
 * 
 * Your frontend can import these types like:
 * import type { User, CreateUserInput } from '../bff/src/types/client';
 */

// GraphQL types will be generated in src/generated/graphql.ts
// after running: npm run codegen
export type * from '../generated/graphql';

// Shared domain models for REST API
export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface CreateUserInput {
  name: string;
  email: string;
}

// REST API response types
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

// REST API endpoint types
export interface HelloResponse {
  greeting: string;
}


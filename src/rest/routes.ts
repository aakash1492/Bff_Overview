import { Router } from 'express';
import type { Request, Response } from 'express';
import type { User, CreateUserInput } from '../types/client';

const router = Router();

// Example: GET /api/users
router.get('/users', async (req: Request, res: Response) => {
  // In real app, fetch from database
  const users: User[] = [
    {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      createdAt: new Date().toISOString(),
    },
  ];
  res.json(users);
});

// Example: GET /api/users/:id
router.get('/users/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  // In real app, fetch from database
  const user: User = {
    id,
    name: 'John Doe',
    email: 'john@example.com',
    createdAt: new Date().toISOString(),
  };
  res.json(user);
});

// Example: POST /api/users
router.post('/users', async (req: Request, res: Response) => {
  const input: CreateUserInput = req.body;
  
  // Validate input (using zod if needed)
  if (!input.name || !input.email) {
    return res.status(400).json({
      error: 'Name and email are required',
    });
  }

  // In real app, save to database
  const newUser: User = {
    id: Date.now().toString(),
    ...input,
    createdAt: new Date().toISOString(),
  };

  res.status(201).json(newUser);
});

// Example: GET /api/hello?name=World
router.get('/hello', (req: Request, res: Response) => {
  const name = (req.query.name as string) || 'World';
  res.json({ greeting: `Hello ${name}!` });
});

export default router;


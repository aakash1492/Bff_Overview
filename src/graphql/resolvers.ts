// Types will be generated after running: npm run codegen
// For now, using inline types
export const resolvers = {
  Query: {
    hello: (_, { name }) => `Hello ${name || 'World'}!`,
    user: (_, { id }) => {
      // In real app, fetch from database
      return {
        id,
        name: 'John Doe',
        email: 'john@example.com',
        createdAt: new Date().toISOString(),
      };
    },
    users: () => {
      // In real app, fetch from database
      return [
        {
          id: '1',
          name: 'John Doe',
          email: 'john@example.com',
          createdAt: new Date().toISOString(),
        },
      ];
    },
  },
  Mutation: {
    createUser: (_, { name, email }) => {
      // In real app, save to database
      return {
        id: '1',
        name,
        email,
        createdAt: new Date().toISOString(),
      };
    },
  },
};


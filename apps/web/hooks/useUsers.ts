import { useQuery } from '@tanstack/react-query';

// This will be updated after running npm run generate:api
// import { UsersService } from '../lib/api-client';

export interface User {
  id: number;
  name: string;
  email: string;
}

export function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: async (): Promise<User[]> => {
      // Temporary implementation - will be replaced with generated client
      const response = await fetch('http://localhost:3000/api/users');
      if (!response.ok) {
        throw new Error('Failed to fetch users');
      }
      return response.json();
    },
  });
}

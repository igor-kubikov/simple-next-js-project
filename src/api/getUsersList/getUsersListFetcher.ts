import { usersListTag } from '@/config/tags';
import { User } from '../getCurrentUser/Interfaces/User';

export default async function getUsersListFetcher(): Promise<User[]> {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users/', {
      next: { tags: [usersListTag] }
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: User[] = await response.json();
    const usersList = data.map(user => {
      user.avatarUrl = `https://api.dicebear.com/9.x/pixel-art/svg?seed=${user.name}`;
      return user;
    });
    return usersList;
  } catch (error) {
    console.error('Ошибка при получении данных пользователей:', error);
    throw error;
  }
}
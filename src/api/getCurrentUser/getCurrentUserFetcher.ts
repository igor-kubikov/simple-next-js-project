import { currentUserTag } from '@/config/tags';
import { User } from './Interfaces/User';

export default async function getCurrentUserFetcher(): Promise<User> {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users/1/', {
      next: { tags: [currentUserTag] }
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: User = await response.json();
    data.avatarUrl = `https://api.dicebear.com/9.x/pixel-art/svg?seed=${data.name}`;
    return data;
  } catch (error) {
    console.error('Ошибка при получении данных пользователя:', error);
    throw error;
  }
}
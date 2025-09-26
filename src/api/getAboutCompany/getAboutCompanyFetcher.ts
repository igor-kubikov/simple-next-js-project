import { About } from './Interfaces/About';

export default async function getAboutCompanyFetcher(): Promise<About> {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: About = await response.json();
    
    const lastModifiedHeader = response.headers.get('date');
    const lastModified = lastModifiedHeader 
        ? new Date(lastModifiedHeader).toISOString()
        : new Date().toISOString();
    
    const aboutWithDate = {
        body: data.body,
        lastModified: lastModified,
    }
    return aboutWithDate;
  } catch (error) {
    console.error('Ошибка при получении данных о компании:', error);
    throw error;
  }
}
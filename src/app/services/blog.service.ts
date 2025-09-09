import { Injectable } from '@angular/core';

export interface Blog {
  id: number;
  title: string;
  author: string;
  date: string;
  summary: string;
  image: string;
}

@Injectable({
  providedIn: 'root',
})
export class BlogService {
  private blogs: Blog[] = [
    {
      id: 1,
      title: 'Explorando la Geología Marina',
      author: 'Dr. Juan Pérez',
      date: '2025-08-20',
      summary: 'Una introducción al estudio de los fondos marinos y su relación con los ecosistemas.',
      image: 'https://source.unsplash.com/400x250/?ocean,geology',
    },
    {
      id: 2,
      title: 'Nuevas Técnicas en Cartografía Geológica',
      author: 'Ana Torres',
      date: '2025-08-15',
      summary: 'Descubre cómo las herramientas digitales están revolucionando la cartografía geológica.',
      image: 'https://source.unsplash.com/400x250/?maps,geology',
    },
  ];

  constructor() {}

  getBlogs(): Blog[] {
    return this.blogs;
  }

  searchBlogs(query: string): Blog[] {
    return this.blogs.filter((blog) =>
      blog.title.toLowerCase().includes(query.toLowerCase())
    );
  }
}

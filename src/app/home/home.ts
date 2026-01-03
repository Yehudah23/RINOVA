import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  imageUrl: string;
  readTime: string;
}

@Component({
  selector: 'app-home',
  imports: [FormsModule, CommonModule ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  featuredPost: BlogPost | null = null;
  blogPosts: BlogPost[] = [];

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.loadBlogPosts();
  }

  loadBlogPosts(): void {
    // Sample blog posts - in a real app, these would come from an API
    const allPosts: BlogPost[] = [
      {
        id: '1',
        title: 'The Future of Recycling: AI-Powered Waste Sorting',
        excerpt: 'Discover how artificial intelligence is revolutionizing the way we sort and process recyclable materials, making the process faster and more efficient.',
        content: '',
        author: 'Sarah Johnson',
        date: 'Dec 20, 2025',
        category: 'Technology',
        imageUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&h=600&fit=crop',
        readTime: '5 min'
      },
      {
        id: '2',
        title: '10 Simple Ways to Reduce Plastic Waste at Home',
        excerpt: 'Easy, actionable tips that anyone can implement to significantly reduce their plastic consumption and contribute to a cleaner environment.',
        content: '',
        author: 'Michael Chen',
        date: 'Dec 18, 2025',
        category: 'Lifestyle',
        imageUrl: 'https://images.unsplash.com/photo-1583183604917-e5e73e97d0ad?w=800&h=600&fit=crop',
        readTime: '4 min'
      },
      {
        id: '3',
        title: 'How Circular Economy is Reshaping Manufacturing',
        excerpt: 'Explore how leading companies are adopting circular economy principles to create sustainable products and reduce environmental impact.',
        content: '',
        author: 'Emily Rodriguez',
        date: 'Dec 15, 2025',
        category: 'Business',
        imageUrl: 'https://images.unsplash.com/photo-1511406361295-0a1ff814c0ce?w=800&h=600&fit=crop',
        readTime: '6 min'
      },
      {
        id: '4',
        title: 'Community Recycling Programs That Work',
        excerpt: 'Success stories from communities around the world that have implemented effective recycling programs and achieved remarkable results.',
        content: '',
        author: 'David Kim',
        date: 'Dec 12, 2025',
        category: 'Community',
        imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=600&fit=crop',
        readTime: '7 min'
      },
      {
        id: '5',
        title: 'Understanding E-Waste: What You Need to Know',
        excerpt: 'Electronic waste is one of the fastest-growing waste streams. Learn about its impact and how to properly dispose of your old electronics.',
        content: '',
        author: 'Sarah Johnson',
        date: 'Dec 10, 2025',
        category: 'Education',
        imageUrl: 'https://images.unsplash.com/photo-1520869562399-e772f042f422?w=800&h=600&fit=crop',
        readTime: '5 min'
      },
      {
        id: '6',
        title: 'Green Innovation: Turning Ocean Plastic into Products',
        excerpt: 'Meet the companies transforming ocean plastic pollution into beautiful, functional products while helping to clean our oceans.',
        content: '',
        author: 'Michael Chen',
        date: 'Dec 8, 2025',
        category: 'Innovation',
        imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop',
        readTime: '6 min'
      }
    ];

    this.featuredPost = allPosts[0];
    this.blogPosts = allPosts.slice(1);
  }

  navigate(route: string): void {
    this.router.navigate([`/${route}`]);
  }
}

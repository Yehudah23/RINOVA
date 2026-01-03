import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  imageUrl: string;
}

@Component({
  selector: 'app-admin-dashboard',
  imports: [FormsModule,CommonModule,ReactiveFormsModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard {
 posts: BlogPost[] = [];
  categories = [
    "Recycling Technology",
    "Sustainability",
    "Environmental Impact",
    "Company News",
    "Community Initiatives"
  ];

  formData: Partial<BlogPost> = {};
  editingPost: BlogPost | null = null;
  successMessage = '';

  constructor(public http: HttpClient) {}

  ngOnInit() {
    this.loadPosts();
  }

  loadPosts() {
    this.http.get<BlogPost[]>('http://localhost/backend/get-posts.php')
      .subscribe(res => this.posts = res);
  }

  savePost() {
    if (!this.formData.title || !this.formData.content || !this.formData.author || !this.formData.category) {
      return;
    }

    if (this.editingPost) {
      this.http.post<any>('http://localhost/backend/update-post.php', {
        id: this.editingPost.id,
        ...this.formData
      }).subscribe(() => {
        this.successMessage = 'Post updated successfully!';
        this.loadPosts();
        this.cancelEdit();
      });
    } else {
      this.http.post<any>('http://localhost/backend/create-post.php', this.formData)
        .subscribe(() => {
          this.successMessage = 'Post created successfully!';
          this.loadPosts();
          this.formData = {};
        });
    }

    setTimeout(() => this.successMessage = '', 3000);
  }

  editPost(post: BlogPost) {
    this.editingPost = post;
    this.formData = { ...post };
  }

  cancelEdit() {
    this.editingPost = null;
    this.formData = {};
  }

  deletePost(id: string) {
    if (confirm('Are you sure you want to delete this post?')) {
      this.http.post<any>('http://localhost/backend/delete-post.php', { id })
        .subscribe(() => {
          this.successMessage = 'Post deleted successfully!';
          this.loadPosts();
          setTimeout(() => this.successMessage = '', 3000);
        });
    }
  }
}

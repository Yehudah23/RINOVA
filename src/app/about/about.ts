import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [CommonModule, RouterModule],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {
  teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & CEO',
      image: '🌟',
      bio: 'Environmental scientist with 15+ years experience in sustainability'
    },
    {
      name: 'Michael Chen',
      role: 'Chief Technology Officer',
      image: '💻',
      bio: 'Innovation expert specializing in green technology solutions'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Operations Director',
      image: '♻️',
      bio: 'Logistics professional passionate about circular economy'
    },
    {
      name: 'David Kim',
      role: 'Community Manager',
      image: '🤝',
      bio: 'Building bridges between communities and sustainable practices'
    }
  ];

  milestones = [
    { year: '2018', title: 'Founded Rinova', description: 'Started with a vision for sustainable recycling' },
    { year: '2019', title: 'First Major Partnership', description: 'Partnered with 50 local businesses' },
    { year: '2021', title: 'Expansion', description: 'Expanded services to 25 cities nationwide' },
    { year: '2023', title: 'Innovation Award', description: 'Received Green Technology Innovation Award' },
    { year: '2025', title: 'Global Impact', description: 'Recycled over 10,000 tons of materials' }
  ];
}

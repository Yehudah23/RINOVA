import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class Contact {
  contactForm = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  submitted = false;

  contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'hello@rinova.com',
      link: 'mailto:hello@rinova.com'
    },
    {
      icon: '📞',
      title: 'Phone',
      value: '+1 (555) 123-4567',
      link: 'tel:+15551234567'
    },
    {
      icon: '📍',
      title: 'Address',
      value: '123 Green Street, Eco City, EC 12345',
      link: 'https://maps.google.com'
    },
    {
      icon: '🕐',
      title: 'Business Hours',
      value: 'Mon-Fri: 9AM - 6PM',
      link: ''
    }
  ];

  socialMedia = [
    { name: 'Facebook', icon: 'bi-facebook', url: 'https://facebook.com', color: '#1877F2' },
    { name: 'Twitter', icon: 'bi-twitter-x', url: 'https://twitter.com', color: '#000000' },
    { name: 'Instagram', icon: 'bi-instagram', url: 'https://instagram.com', color: '#E4405F' },
    { name: 'LinkedIn', icon: 'bi-linkedin', url: 'https://linkedin.com', color: '#0A66C2' },
    { name: 'YouTube', icon: 'bi-youtube', url: 'https://youtube.com', color: '#FF0000' }
  ];

  onSubmit() {
    if (this.contactForm.name && this.contactForm.email && this.contactForm.message) {
      this.submitted = true;
      console.log('Form submitted:', this.contactForm);
      // Here you would typically send the form data to a backend service
      setTimeout(() => {
        this.submitted = false;
        this.contactForm = { name: '', email: '', subject: '', message: '' };
      }, 3000);
    }
  }
}

import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
isAdmin: boolean = true;  

  constructor(public router: Router) { }

  ngOnInit(): void {
    // this.isAdmin = !!localStorage.getItem('isAdmin');
  }

  navigate(page: string): void {
    this.router.navigate([page]);
  }

  logout(): void {
    localStorage.removeItem('isAdmin');
    this.isAdmin = true;
    this.router.navigate(['home']);
  }
}

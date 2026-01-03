import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-donate-page',
  imports: [FormsModule,CommonModule],
  templateUrl: './donate-page.html',
  styleUrl: './donate-page.css'
})
export class DonatePage {
predefinedAmounts = ["25", "50", "100", "250", "500"];
  donationTypes = [
    "General Fund",
    "Equipment Purchase",
    "Community Programs",
    "Research & Development",
    "Environmental Education"
  ];

  selectedAmount = '';
  customAmount = '';
  donationType = '';
  donorInfo = { name: '', email: '', message: '' };
  submitted = false;

  constructor(public http: HttpClient) {}

  get finalAmount() {
    return this.customAmount || this.selectedAmount;
  }

  submitDonation() {
    this.http.post<any>('http://localhost/backend/donate.php', {
      amount: this.finalAmount,
      type: this.donationType,
      donor: this.donorInfo
    }).subscribe(() => {
      this.submitted = true;
      setTimeout(() => this.submitted = false, 5000);
    });
  }
}

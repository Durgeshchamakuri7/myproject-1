import { Component } from '@angular/core';

@Component({
  selector: 'app-hero-section',
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.css'
})
export class HeroSectionComponent {
  title = "Delhi's Trusted Corporate Uniform Supplier";
  subtitle = "Factory Direct | Bulk Orders | GST Billing";

  onGetQuote() {
    alert('Quote request sent! We will contact you soon.');
  }

  onWhatsApp() {
    alert('Opening WhatsApp...');
  }
}

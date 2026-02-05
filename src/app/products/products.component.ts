import { Component } from '@angular/core';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {

   products = [
    { name: 'Polo T-Shirts', description: 'Get Price for Delhi', icon: 'checkroom' },
    { name: 'Corporate Shirts', description: 'Get Price for Delhi', icon: 'business_center' },
    { name: 'Chef Uniforms', description: 'Get Price for Delhi', icon: 'restaurant' },
    { name: 'Security Uniforms', description: 'Get Price for Delhi', icon: 'security' }
  ];
  
  getPrice(product: string) {
    alert(`Price request for ${product} sent! We'll WhatsApp you the quote.`);
  }

}

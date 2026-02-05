import { Component } from '@angular/core';

@Component({
  selector: 'app-order-process',
  templateUrl: './order-process.component.html',
  styleUrl: './order-process.component.css'
})
export class OrderProcessComponent {
  steps = [
    { number: 1, title: 'Share Requirement', description: 'Call / WhatsApp', icon: 'share' },
    { number: 2, title: 'Design + Quote', description: 'Customized for you', icon: 'design_services' },
    { number: 3, title: 'Sample Approval', description: 'Before bulk production', icon: 'approval' },
    { number: 4, title: 'Bulk Delivery', description: 'To Delhi NCR', icon: 'local_shipping' }
  ];
}

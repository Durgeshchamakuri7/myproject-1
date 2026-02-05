import { Component } from '@angular/core';

@Component({
  selector: 'app-delivery',
  templateUrl: './delivery.component.html',
  styleUrl: './delivery.component.css'
})
export class DeliveryComponent {
deliveryCities = ['Delhi', 'Noida', 'Gurugram', 'Ghaziabad', 'Faridabad'];
  
  features = [
    { title: 'Transport Partner Network', icon: 'local_shipping' },
    { title: 'Bulk Dispatch Capability', icon: 'inventory' }
  ];
}

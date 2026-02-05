import { Component } from '@angular/core';

@Component({
  selector: 'app-industries',
  templateUrl: './industries.component.html',
  styleUrl: './industries.component.css'
})
export class IndustriesComponent {

  industries = [
    { name: 'Corporate', icon: 'business', color: '#4285F4' },
    { name: 'Restaurant', icon: 'restaurant', color: '#34A853' },
    { name: 'School', icon: 'school', color: '#FBBC05' },
    { name: 'Hospital', icon: 'local_hospital', color: '#EA4335' }
  ];

}

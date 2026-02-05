import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
currentYear = new Date().getFullYear();
  email = 'info@osamruniforms.com'; // Store email in variable
  phone = '+91 98765 43210';
  location = 'Delhi NCR, India';
}

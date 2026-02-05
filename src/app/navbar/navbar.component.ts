import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  navItems = [
    { name: 'Home', id: 'home' },
    { name: 'Products', id: 'products' },
    { name: 'Industries', id: 'industries' },
    { name: 'Samples', id: 'samples' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' }
  ];

  constructor(private router: Router) {}

  scrollToSection(sectionId: string, event: Event): void {
    event.preventDefault();
    
    if (sectionId === 'contact') {
      // For contact, scroll to footer
      this.scrollToElement('footer');
      return;
    }
    
    this.scrollToElement(sectionId);
  }

  private scrollToElement(elementId: string): void {
    const element = document.getElementById(elementId);
    if (element) {
      // Smooth scroll to element
      element.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
      
      // Update URL without reloading (optional)
      this.router.navigate([], { 
        fragment: elementId,
        replaceUrl: true 
      });
    }
  }
}
import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, IonicModule],
  templateUrl: './developers.component.html',
  styleUrls: ['./developers.component.scss'],
})
export class DevelopersComponent {
  isMenuOpen = false;
  isDesktop = window.innerWidth >= 768;

  user = {
    name: 'Red Faranial',
    number: '09123456789',
    image: 'assets/icon/spastan logo (1).png',
  };

  menuItems = [
    { label: 'Home', icon: 'home-outline', route: '/home' },
    { label: 'Products', icon: 'cube-outline', route: '/products' },
    { label: 'Cart', icon: 'cart-outline', route: '/cart' },
    { label: 'Company History', icon: 'book-outline', route: '/history' },
    { label: 'About the Spastan', icon: 'information-circle-outline', route: '/about' },
    { label: 'Developers', icon: 'code-outline', route: '/developers' },
    { label: 'Contact Us', icon: 'call-outline', route: '/contact' },
  ];

  constructor(private router: Router) {}

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  navigate(item: { route?: string }) {
    if (item.route) this.router.navigate([item.route]);
    this.isMenuOpen = false;
  }

  @HostListener('window:resize')
  onResize() {
    this.isDesktop = window.innerWidth >= 768;
    if (this.isDesktop) this.isMenuOpen = false;
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.isMenuOpen) this.isMenuOpen = false;
  }

  goToCart() {
    this.router.navigate(['/cart']);
  }
  
  logout() {
    this.router.navigate(['/landing']);
  }
}

import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, IonicModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent {
  isMenuOpen = false;
  isDesktop = window.innerWidth >= 768;

  user = {
    name: 'Red Faranial',
    number: '09123456789',
    image: 'assets/icon/red.png',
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

  foodCategories = [
    {
      name: 'Long Pasta',
      image: 'https://i.pinimg.com/736x/71/44/08/71440833e8365b4d8539d2b6995ccc90.jpg',
      description: 'Twirl it, toss it, love it. Classic strands that soak up every drop of flavor.',
    },
    {
      name: 'Short Pasta',
      image: 'https://i.pinimg.com/736x/3c/db/0f/3cdb0f781d74b94b2b00cf4beb234a50.jpg',
      description: 'Bite-sized shapes made for catching every bit of sauce and goodness.',
    },{
      name: 'Stuffed Pasta',
      image: 'https://i.pinimg.com/736x/4d/f0/b1/4df0b1c8fca40ac3eed17ab59477a6b7.jpg',
      description: 'Little pockets of joy filled with rich, creamy, or savory surprises.',
    },{
      name: 'Baked & Sheet Pasta',
      image: 'https://i.pinimg.com/736x/e6/0d/9d/e60d9d31429a1da7e010bfa0df255e1a.jpg',
      description: 'Layers of comfort, baked to golden perfection with melty cheese and sauce.',
    },{
      name: 'Soup & Small Pasta',
      image: 'https://i.pinimg.com/736x/b9/4f/11/b94f115e59e13fab80e534897b168e2d.jpg',
      description: 'Tiny shapes that bring warmth and heart to every spoonful.',
    },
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
  
  viewMenu(category: string) {
    this.router.navigate(['/products'], { queryParams: { category } });
  }
  
  goToCart() {
    this.router.navigate(['/cart']);
  }
  
  logout() {
    this.router.navigate(['/landing']);
  }
}

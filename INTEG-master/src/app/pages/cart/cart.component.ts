import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { IonicModule, MenuController, NavController, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss'],
  imports: [CommonModule, IonicModule, RouterModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class CartComponent {
  user = {
    image: 'assets/icon/default-user.png',
    name: 'Red Faranial',
    number: '09123456789',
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

  cartItems = [
    { name: 'Ravioli', price: 250, quantity: 1, image: 'https://i.pinimg.com/736x/62/3b/5b/623b5bedaae9ef527e28410fa55c6108.jpg' },
    { name: 'Penne', price: 150, quantity: 2, image: 'https://i.pinimg.com/736x/3c/db/0f/3cdb0f781d74b94b2b00cf4beb234a50.jpg' },
  ];

  constructor(
    private menuCtrl: MenuController,
    private navCtrl: NavController,
    private toastCtrl: ToastController
  ) {}

  ionViewWillEnter() {
    this.menuCtrl.enable(true, 'mainMenu');
  }

  navigate(item: any) {
    this.navCtrl.navigateForward(item.route);
  }

  logout() {
    console.log('Logged out');
  }

  goToCart() {
    this.navCtrl.navigateForward('/cart');
  }

  increaseQuantity(item: any) {
    item.quantity++;
  }

  decreaseQuantity(item: any) {
    if (item.quantity > 1) item.quantity--;
  }

  removeItem(item: any) {
    this.cartItems = this.cartItems.filter(i => i !== item);
  }

  getTotal() {
    return this.cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  }

  async checkout() {
    const toast = await this.toastCtrl.create({
      message: '🎉 Order placed successfully! Thank you for shopping with us!',
      duration: 2500,
      color: 'white', // You can also try 'success', 'warning', 'primary'
      position: 'top',
      cssClass: 'checkout-toast', // Custom style below
    });
    await toast.present();

    // Optional: clear cart
    this.cartItems = [];
  }
}

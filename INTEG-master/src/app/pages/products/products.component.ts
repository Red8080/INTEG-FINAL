import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { IonicModule, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { OrderModalComponent } from './order-modal.component';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterModule, IonicModule, FormsModule, OrderModalComponent],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss'],
})
export class ProductsComponent {
  searchTerm = '';
  selectedCategory = 'all';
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
    { label: 'About the App', icon: 'information-circle-outline', route: '/about' },
    { label: 'Developers', icon: 'code-outline', route: '/developers' },
    { label: 'Contact Us', icon: 'call-outline', route: '/contact' },
  ];

 foodCategories = [
    {
      name: 'Long Pasta',
      dishes: [
        { name: 'Spaghetti', image: 'https://i.pinimg.com/736x/42/96/72/429672ab018689abdd7ac5bd5f45b163.jpg', description: 'Long, round strands; ideal with tomato-based sauces and meatballs.' },
        { name: 'Linguine', image: 'https://i.pinimg.com/736x/b7/bc/92/b7bc9293e94f7d045e79935016960f83.jpg', description: 'Flat, narrow ribbons; pairs well with seafood and light oil-based sauces.' },
        { name: 'Fettuccine', image: 'https://i.pinimg.com/736x/17/9d/69/179d69f2f5669aa5d7c7a64959a9291c.jpg', description: 'Flat, wide ribbons; classic with rich cream sauces like Alfredo.' },
        { name: 'Tagliatelle', image: 'https://i.pinimg.com/736x/e1/d3/f9/e1d3f9770d62298d9643fd3e419bb030.jpg', description: 'Broad ribbons; hearty partner for ragùs and mushroom sauces.' },
        { name: 'Capellini Angel Hair', image: 'https://i.pinimg.com/736x/0b/5d/cc/0b5dccb4455191adb05f4f1f88568f99.jpg', description: 'Extremely thin strands; best with delicate seafood or light herb sauces.' },
        { name: 'Bucatini', image: 'https://i.pinimg.com/736x/42/df/aa/42dfaae91d3960f5557a90e31596f2a1.jpg', description: 'Thick hollow strands; holds robust, chunky sauces and pancetta.' },
        { name: 'Vermicelli', image: 'https://i.pinimg.com/736x/09/28/ee/0928eeece00c5e92809b79daab4c35f2.jpg', description: 'Thin round strands; versatile for soups and light tomato sauces.' },
        { name: 'Pappardelle', image: 'https://i.pinimg.com/736x/a2/90/aa/a290aa3287f50e2c55eb87cf2d43a8c6.jpg', description: 'Very wide ribbons; excellent with game, slow-cooked ragùs or rich sauces.' },
        { name: 'Trenette', image: 'https://i.pinimg.com/474x/e5/ec/8b/e5ec8b3dff913aa2deaa26bdcb9e64d5.jpg', description: 'Flat, narrow strips; traditional with pesto and seafood preparations.' },
        { name: 'Bigoli', image: 'https://i.pinimg.com/736x/27/30/ee/2730eec9aa99d63fb3e02c978a07c106.jpg', description: 'Thick, dense strands; rustic texture that clings to hearty sauces.' },
      ],
    },
    {
      name: 'Short Pasta',
      dishes: [
        { name: 'Penne', image: 'https://i.pinimg.com/736x/3c/db/0f/3cdb0f781d74b94b2b00cf4beb234a50.jpg', description: 'Ridged, angled tubes; excellent for baked dishes and chunky sauces.' },
        { name: 'Rigatoni', image: 'https://i.pinimg.com/736x/c4/70/f1/c470f13ff7fb3ac0858b21e3eb065588.jpg', description: 'Large ridged tubes; perfect for meaty ragùs and baked casseroles.' },
        { name: 'Ziti', image: 'https://i.pinimg.com/736x/2d/37/99/2d37993190fdc8bb1b32209d842e28f8.jpg', description: 'Smooth medium tubes; classic in casseroles and tomato-based bakes.' },
        { name: 'Macaroni', image: 'https://i.pinimg.com/736x/f1/3a/cf/f13acf4af0d27c7d2169d9bdaf6c8182.jpg', description: 'Short curved tubes; iconic for creamy mac and cheese.' },
        { name: 'Farfalle', image: 'https://i.pinimg.com/736x/ec/8e/ed/ec8eedb31bbf3edb55bbfeed1c4c5cbf.jpg ', description: 'Bow-tie shapes; works well in salads, cream, or pesto sauces.' },
        { name: 'Rotini', image: 'https://i.pinimg.com/736x/4d/c0/c0/4dc0c0c0f41123deda6b63b7d29e5f5c.jpg', description: 'Spiral corkscrews; trap sauce in grooves for bold flavors.' },
        { name: 'Cavattapi', image: 'https://i.pinimg.com/736x/86/aa/e5/86aae550a6e3bdcbdedc6f4cf24764ed.jpg', description: 'Curled tube shapes; sturdy and great with cheese and vegetables.' },
        { name: 'Conchiglie', image: 'https://i.pinimg.com/736x/a4/7c/3f/a47c3f8c092ab6580373400c038e088c.jpg', description: 'Shell-shaped pieces; capture chunky sauces and fillings inside.' },
        { name: 'Gemelli', image: 'https://i.pinimg.com/474x/19/6e/1c/196e1cbee410b8fec6756cea99c030e9.jpg', description: 'Twisted twin strands; holds pesto and light, oily sauces well.' },
        { name: 'Casarecce', image: 'https://i.pinimg.com/736x/db/14/49/db1449221c48202f8f6581089121f98e.jpg', description: 'Rolled S-shaped pieces; hearty texture for vegetable or meat sauces.' },
      ],
    },
    {
      name: 'Stuffed Pasta',
      dishes: [
        { name: 'Ravioli', image: 'https://i.pinimg.com/736x/62/3b/5b/623b5bedaae9ef527e28410fa55c6108.jpg', description: 'Square filled pillows; commonly stuffed with cheese, meat, or vegetables.' },
        { name: 'Tortellini', image: 'https://i.pinimg.com/736x/a4/11/2a/a4112a1b81c83e0ac45cca2c2b23f759.jpg', description: 'Ring-shaped filled bites; often served in broth or with cream.' },
        { name: 'Cappelletti', image: 'https://i.pinimg.com/736x/73/33/1e/73331e79bcf0bea05faa8db88d7d84f5.jpg', description: 'Small hat-shaped parcels; typically filled with meat or cheese.' },
        { name: 'Agnolotti', image: 'https://i.pinimg.com/736x/2e/f4/91/2ef49128b12d90aaf06101fd7cbc2f64.jpg', description: 'Folded filled pockets; traditional with roasted meats and earthy fillings.' },
        { name: 'Mezzelune', image: 'https://i.pinimg.com/736x/4a/0a/22/4a0a22bb7316df0a759988471623e67f.jpg', description: 'Half-moon filled pieces; delicate fillings like ricotta and herbs.' },
        { name: 'Caramelle', image: 'https://i.pinimg.com/736x/1f/8e/54/1f8e545c2beb83c02f789e49426f989b.jpg', description: 'Candy-wrapped shapes; can be sweet or savory depending on filling.' },
        { name: 'Fagottini', image: 'https://i.pinimg.com/736x/a6/a6/3e/a6a63e2c2eb554b2df71b56e70547b76.jpg', description: 'Small parcel-like pockets; elegant single-portion fillings for appetizers.' },
        { name: 'Pansotti', image: 'https://i.pinimg.com/736x/17/87/54/17875424bb1fb632cfe5541f25c2ec55.jpg', description: 'Large filled dumplings; rustic herb-and-cheese style fillings are common.' },
        { name: 'Tortelloni', image: 'https://i.pinimg.com/736x/e3/a5/2c/e3a52c487d84b4b22128f23d784d686c.jpg', description: 'Large tortellini-style pieces; hearty fillings paired with rich sauces.' },
        { name: 'Cannelloni ', image: 'https://i.pinimg.com/736x/57/e9/47/57e9471e7d1614dba0580ee44630ab51.jpg', description: 'Large filled tubes; typically stuffed with meat or cheese and baked.' },
      ],
    },
    {
      name: 'Baked & Sheet Pasta',
      dishes: [
        { name: 'Lasagna', image: 'https://i.pinimg.com/736x/10/42/b9/1042b9efa1f951f6b90763d89ed44ec2.jpg', description: 'Layered pasta sheets with sauce, cheese, and various fillings.' },
        { name: 'Manicotti', image: 'https://i.pinimg.com/736x/5a/f4/60/5af460784cf1d3309041bd21ff04486b.jpg', description: 'Large tubes stuffed with ricotta or meat and baked.' },
        { name: 'Paccheri', image: 'https://i.pinimg.com/474x/33/91/a6/3391a675d568488ebe5bc5a4d7bc9eaa.jpg', description: 'Very large tubes; ideal for chunky seafood or rich ragùs.' },
        { name: 'Cannelloni', image: 'https://i.pinimg.com/736x/57/e9/47/57e9471e7d1614dba0580ee44630ab51.jpg', description: 'Stuffed oven-baked tubes often covered with béchamel or tomato.' },
        { name: 'Lumaconi', image: 'https://i.pinimg.com/736x/01/9c/9d/019c9d49d1781ede9437f8343560596d.jpg', description: 'Large snail-shaped shells; excellent for stuffing and baking.' },
        { name: 'Ziti al Forno', image: 'https://i.pinimg.com/736x/cd/f5/66/cdf5662296f833d6a25eba39ace31b61.jpg', description: 'Baked ziti; ziti mixed with sauce and cheese, then baked.' },
        { name: 'Rotolo', image: 'https://i.pinimg.com/736x/60/26/c5/6026c56b8d226b55485791eeaf9e93ef.jpg', description: 'Rolled pasta log; filled, rolled, sliced, and served as portions.' },
        { name: 'Timballo', image: 'https://i.pinimg.com/736x/7a/f1/6e/7af16e05bd5bfecde46d4c540fbac336.jpg', description: 'Pasta pie or timbale; layered and baked to a firm set.' },
        { name: 'Malfadine', image: 'https://i.pinimg.com/736x/14/fc/6b/14fc6bcc6dea8b715fc450e3f341f3c2.jpg', description: 'Ruffled-edge ribbons; add texture and bite to lighter sauces.' },
        { name: 'Rigatoni al Forno', image: 'https://i.pinimg.com/736x/ea/d3/2a/ead32a6fb4068c656ad8ab4de4222655.jpg', description: 'Baked rigatoni with cheese and a rich, hearty sauce.' },
      ],
    },
    {
      name: 'Soup & Small Pasta',
      dishes: [
        { name: 'Orzo', image: 'https://i.pinimg.com/474x/bb/78/cf/bb78cf612cf3eb3a4221c437a708c2ec.jpg', description: 'Rice-shaped pasta; commonly used in soups and salads.' },
        { name: 'Ditalini', image: 'https://i.pinimg.com/736x/84/29/ce/8429ce044c0e8862e36774579e883aa8.jpg', description: 'Tiny short tubes; classic in minestrone and brothy soups.' },
        { name: 'Acini di Pepe', image: 'https://i.pinimg.com/736x/eb/74/a8/eb74a8b277fac39776eea25f78a3d35b.jpg', description: 'Small bead-like pasta; used in delicate broths and soups.' },
        { name: 'Stelline ', image: 'https://i.pinimg.com/736x/6f/12/8d/6f128d7a10c34d2ff890371620259a6d.jpg', description: 'Tiny star shapes; popular in children’s soups and broths.' },
        { name: 'Anellini ', image: 'https://i.pinimg.com/474x/36/86/38/368638872bdb53ede7dbe2d599510aa2.jpg', description: 'Small ring-shaped pieces; good for soups and pasta salads.' },
        { name: 'Fregola ', image: 'https://i.pinimg.com/736x/6e/cb/86/6ecb86d7eeb145f419ece23eaa2c449c.jpg', description: 'Toasted semolina pearls; nutty flavor, used in broths and salads.' },
        { name: 'Filini ', image: 'https://i.pinimg.com/736x/b7/f5/6f/b7f56fe79f8c7e2f75228364f168705b.jpg', description: 'Very thin noodle threads; suited for clear soups and broths.' },
        { name: 'Pastina', image: 'https://i.pinimg.com/736x/ae/4f/ed/ae4fed47163c712b82c8adb188b1b514.jpg', description: 'Tiny pasta bits for soup; often served to children and in broths.' },
        { name: 'Quadrettini ', image: 'https://i.pinimg.com/736x/f3/c4/b7/f3c4b7f2bf7fb4c9939d4ad07a679f6e.jpg', description: 'Small square pieces; perfect for light soups and consommés.' },
        { name: 'Grattini ', image: 'https://i.pinimg.com/474x/1f/a0/96/1fa0969af33c5591dc94f30d85dc8d06.jpg', description: 'Fine grated-style pasta; adds delicate texture to soups.' },
      ],
    },
  ];


  filteredCategories = [...this.foodCategories];

  constructor(
    private router: Router, 
    private route: ActivatedRoute,
    private modalCtrl: ModalController
  ) {}

  async openOrderModal(dish: any) {
    const modal = await this.modalCtrl.create({
      component: OrderModalComponent,
      componentProps: { dish }
    });
    await modal.present();

    const { data } = await modal.onWillDismiss();
    if (data?.order) {
      console.log('Order confirmed:', data.order);
      // TODO: Add to cart functionality
    }
  }

  goToCart() {
    this.router.navigate(['/cart']);
  }

  filterDishes() {
    const term = this.searchTerm.toLowerCase();

    const byCategory =
      this.selectedCategory === 'all'
        ? this.foodCategories
        : this.foodCategories.filter(c => c.name === this.selectedCategory);

    this.filteredCategories = byCategory
      .map(c => ({
        ...c,
        dishes: c.dishes.filter(d =>
          d.name.toLowerCase().includes(term)
        ),
      }))
      .filter(c => c.dishes.length > 0);
  }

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
  
  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const category = params['category'];
      if (category) {
        this.selectedCategory = category;
        this.filterDishes();
      }
    });
  }
  
  logout() {
    this.router.navigate(['/landing']);
  }
}
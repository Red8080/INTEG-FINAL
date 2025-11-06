import { Component, Input } from '@angular/core';
import { IonicModule, ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-order-modal',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  template: `
    <ion-header>
      <ion-toolbar>
        <ion-title>Order {{ dish?.name }}</ion-title>
        <ion-buttons slot="end">
          <ion-button (click)="dismiss()">Close</ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="dish-image">
        <img [src]="dish?.image" [alt]="dish?.name"/>
      </div>

      <ion-item>
        <ion-label position="stacked">Size</ion-label>
        <ion-segment [(ngModel)]="order.size">
          <ion-segment-button value="Small">Small</ion-segment-button>
          <ion-segment-button value="Regular">Regular</ion-segment-button>
          <ion-segment-button value="Large">Large</ion-segment-button>
        </ion-segment>
      </ion-item>

      <ion-item>
        <ion-label position="stacked">Quantity</ion-label>
        <ion-input type="number" [(ngModel)]="order.quantity" min="1"></ion-input>
      </ion-item>

      <ion-list>
        <ion-list-header>
          <ion-label>Add Extras</ion-label>
        </ion-list-header>
        <ion-item>
          <ion-label>Extra Cheese</ion-label>
          <ion-checkbox slot="end" [(ngModel)]="order.extras.cheese"></ion-checkbox>
        </ion-item>
        <ion-item>
          <ion-label>Garlic Bread</ion-label>
          <ion-checkbox slot="end" [(ngModel)]="order.extras.garlicBread"></ion-checkbox>
        </ion-item>
        <ion-item>
          <ion-label>Extra Sauce</ion-label>
          <ion-checkbox slot="end" [(ngModel)]="order.extras.sauce"></ion-checkbox>
        </ion-item>
      </ion-list>

      <ion-item>
        <ion-label position="stacked">Special Instructions</ion-label>
        <ion-textarea 
          [(ngModel)]="order.notes" 
          placeholder="Any special requests?"
          rows="3">
        </ion-textarea>
      </ion-item>

      <div class="button-group">
        <ion-button expand="block" color="medium" (click)="dismiss()">Cancel</ion-button>
        <ion-button expand="block" color="primary" (click)="confirmOrder()">Add to Cart</ion-button>
      </div>
    </ion-content>
  `,
  styles: [`
    .dish-image {
      text-align: center;
      margin: 16px 0;
    }
    .dish-image img {
      max-width: 200px;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    .button-group {
      margin-top: 24px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    ion-segment {
      margin-top: 8px;
    }
  `]
})
export class OrderModalComponent {
  @Input() dish: any;

  order = {
    size: 'Regular',
    quantity: 1,
    extras: {
      cheese: false,
      garlicBread: false,
      sauce: false
    },
    notes: ''
  };

  constructor(private modalCtrl: ModalController) {}

  dismiss() {
    this.modalCtrl.dismiss();
  }

  confirmOrder() {
    const payload = {
      dish: this.dish,
      details: this.order
    };
    this.modalCtrl.dismiss({ order: payload });
  }
}
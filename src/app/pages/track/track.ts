import { Component, signal } from '@angular/core';
import { Header } from '../../header/header';
import { FormsModule } from '@angular/forms';
import { DeliveryApi } from '../../services/delivery-api';

@Component({
  selector: 'app-track',
  imports: [Header, FormsModule],
  templateUrl: './track.html',
  styleUrl: './track.css',
})
export class Track {
  trackNumber = '';
  trackResult: any = signal(null);

constructor(private deliveryApi: DeliveryApi) {}


trackShipment(): void {
  const rawValue = this.trackNumber.trim();

  if (!rawValue) {
    alert('Заполните номер отправления');
    return;
  }

  const numericId = Number(rawValue);
  if (isNaN(numericId)) {
    alert('Номер отправления должен быть числом');
    return;
  }

  this.deliveryApi.getDeliveryInfo(numericId).subscribe((response) => {
    if ('error' in response) {
      alert(response.error);
      return;
    }
    this.trackResult.set(response);
  });
}


}




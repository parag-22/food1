// src/app/order-status.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type OrderStage = 'placed' | 'confirmed' | 'preparing' | 'out-for-delivery' | 'delivered' | 'failed';

export interface OrderStatus {
  id: string;
  restaurantName: string;
  stage: OrderStage;
  message: string;
  timestamp: number;
}

const STORAGE_KEY = 'latestOrderStatus';

@Injectable({ providedIn: 'root' })
export class OrderStatusService {
  private statusSubject = new BehaviorSubject<OrderStatus | null>(this.load());
  status$ = this.statusSubject.asObservable();

  set(status: OrderStatus) {
    this.statusSubject.next(status);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(status));
  }

  clear() {
    this.statusSubject.next(null);
    localStorage.removeItem(STORAGE_KEY);
  }

  private load(): OrderStatus | null {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) as OrderStatus : null;
    }
}

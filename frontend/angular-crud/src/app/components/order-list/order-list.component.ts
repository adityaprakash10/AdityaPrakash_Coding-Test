import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-order-list',
  templateUrl: './order-list.component.html',
  styleUrls: ['./order-list.component.css']
})
export class OrderListComponent implements OnInit {
  orders: any[] = [];
  currentUserId: number | null = null;

  constructor(
    private orderService: OrderService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.currentUserId = this.authService.currentUserValue?.id ?? null;
    if (this.currentUserId) {
      this.loadOrders();
    }
  }

  loadOrders(): void {
    if (!this.currentUserId) return;
    this.orderService.getOrders(this.currentUserId).subscribe(data => {
      this.orders = data;
    });
  }

  deleteOrder(orderId: string): void {
    if (confirm('Are you sure you want to delete this order?')) {
      this.orderService.deleteOrder(orderId).subscribe(() => {
        this.loadOrders(); // Refresh the list after deletion
      });
    }
  }
}
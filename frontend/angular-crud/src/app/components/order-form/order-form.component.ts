import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-order-form',
  templateUrl: './order-form.component.html',
  styleUrls: ['./order-form.component.css']
})
export class OrderFormComponent implements OnInit {
  allProducts: any[] = [];
  selectedProductIds: string[] = [];
  currentUserId: number | null = null;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private productService: ProductService,
    private orderService: OrderService,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.productService.getProducts().subscribe(data => {
      this.allProducts = data;
    });
    this.currentUserId = this.authService.currentUserValue?.id ?? null;
  }

  // Handles the checkbox change event
  onProductChange(productId: string, event: Event): void {
    const isChecked = (event.target as HTMLInputElement).checked;
    if (isChecked) {
      this.selectedProductIds.push(productId);
    } else {
      const index = this.selectedProductIds.indexOf(productId);
      if (index > -1) {
        this.selectedProductIds.splice(index, 1);
      }
    }
  }

  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.currentUserId || this.selectedProductIds.length === 0) {
      this.errorMessage = 'You must be logged in and select at least one product.';
      return;
    }

    const orderData = {
      userId: this.currentUserId,
      productIds: this.selectedProductIds
    };

    this.orderService.createOrder(orderData).subscribe({
      next: (response) => {
        this.successMessage = `Order created successfully! Order ID: ${response._id}`;
        setTimeout(() => this.router.navigate(['/products']), 3000);
      },
      error: (err) => {
        this.errorMessage = err.error.message || 'Failed to create order.';
      }
    });
  }
}
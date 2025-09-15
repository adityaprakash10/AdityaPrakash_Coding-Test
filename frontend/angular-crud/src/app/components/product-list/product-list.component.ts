import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { AuthService } from '../../services/auth.service'; // <-- Import AuthService

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: any[] = [];
  currentUserId: number | null = null; // <-- Property to hold user ID

  constructor(
    private productService: ProductService,
    private authService: AuthService // <-- Inject AuthService
  ) { }

  ngOnInit(): void {
    this.loadProducts();
    this.currentUserId = this.authService.currentUserValue.id; // <-- Get user ID
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe(data => {
      this.products = data;
    });
  }

  deleteProduct(id: string): void {
    this.productService.deleteProduct(id).subscribe(() => {
      this.loadProducts(); // Refresh the list
    });
  }
}
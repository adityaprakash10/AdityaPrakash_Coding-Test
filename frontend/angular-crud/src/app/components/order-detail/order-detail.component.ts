import { Component, OnInit } from '@angular/core';
    import { ActivatedRoute } from '@angular/router';
    import { OrderService } from '../../services/order.service';

    @Component({
      selector: 'app-order-detail',
      templateUrl: './order-detail.component.html',
      styleUrls: ['./order-detail.component.css']
    })
    export class OrderDetailComponent implements OnInit {
      order: any = null;
      isLoading = true;

      constructor(
        private route: ActivatedRoute,
        private orderService: OrderService
      ) { }

      ngOnInit(): void {
        const orderId = this.route.snapshot.paramMap.get('id');
        if (orderId) {
          this.orderService.getOrder(orderId).subscribe(data => {
            this.order = data;
            this.isLoading = false;
          });
        }
      }
    }
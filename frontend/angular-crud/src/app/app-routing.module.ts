import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// --- Import Components and Guards ---
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductFormComponent } from './components/product-form/product-form.component';
import { OrderListComponent } from './components/order-list/order-list.component';
import { OrderFormComponent } from './components/order-form/order-form.component';
import { OrderDetailComponent } from './components/order-detail/order-detail.component';
import { AuthGuard } from './services/auth.guard';

const routes: Routes = [
  // --- Publicly Accessible Routes ---
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // --- Protected Routes (Require Authentication) ---
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },

  { path: 'products', component: ProductListComponent, canActivate: [AuthGuard] },
  { path: 'products/new', component: ProductFormComponent, canActivate: [AuthGuard] },
  { path: 'products/edit/:id', component: ProductFormComponent, canActivate: [AuthGuard] },

  { path: 'orders', component: OrderListComponent, canActivate: [AuthGuard] },
  { path: 'orders/new', component: OrderFormComponent, canActivate: [AuthGuard] },
  { path: 'orders/:id', component: OrderDetailComponent, canActivate: [AuthGuard] },


  // --- Redirects and Wildcards ---
  // If the user goes to the root path, redirect them to the dashboard.
  // The AuthGuard will then handle redirecting to login if they are not authenticated.
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },

  // If the user enters a URL that doesn't match any route, redirect them to the dashboard.
  { path: '**', redirectTo: '/dashboard' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
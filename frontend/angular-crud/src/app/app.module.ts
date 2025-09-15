// --- Angular Core Modules ---
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

// --- Feature Modules ---
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

// --- Routing ---
import { AppRoutingModule } from './app-routing.module';

// --- App Components ---
import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductFormComponent } from './components/product-form/product-form.component';
import { OrderListComponent } from './components/order-list/order-list.component';
import { OrderFormComponent } from './components/order-form/order-form.component';
import { OrderDetailComponent } from './components/order-detail/order-detail.component';


@NgModule({
  // All components used within this module must be declared here.
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    DashboardComponent,
    ProductListComponent,
    ProductFormComponent,
    OrderListComponent,
    OrderFormComponent,
    OrderDetailComponent
  ],

  // All external modules that this module depends on.
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule
  ],

  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
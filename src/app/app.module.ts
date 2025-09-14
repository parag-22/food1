import { isDevMode, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { MenuComponent } from './menu/menu.component';
import { RMenuComponent } from './restaurant-dash-board/restaurant-dash-board.component';
import { LucideAngularModule, ShoppingCart } from 'lucide-angular';

import { RestaurantComponent } from './restaurant/restaurant.component';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CartComponent } from './cart/cart.component';

//import { NavbarComponent } from './navbar/navbar.component';
//import { RestuaurantMenuComponent } from './restuaurant-menu/restuaurant-menu.component';


@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    MenuComponent,
    RMenuComponent,
    RestaurantComponent,
    CartComponent,
  //  NavbarComponent,
   // RestuaurantMenuComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule,
    HttpClientModule,
     ReactiveFormsModule,
    LucideAngularModule.pick({ ShoppingCart }),FormsModule,
   // RMenuComponent
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

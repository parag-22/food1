import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
//import { HomeComponent } from './user/home/home.component';
import { RestaurantComponent} from './restaurant/restaurant.component';
import { MenuComponent } from './menu/menu.component';
import { HomeComponent } from './home/home.component';
import { CartComponent } from './cart/cart.component';

//import { RMenuComponent } from './rOwner/r-menu/r-menu.component';

const routes: Routes = [
  
  { path: '', component: HomeComponent },
  {path:'cart',component:CartComponent},
  {path:'menu/:id',component:MenuComponent},
  {path:'restaurants',component:RestaurantComponent},
  { path: 'restaurant/:id', component: MenuComponent },
 // { path: 'owner/restaurant/:id', component: RMenuComponent }

];



@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

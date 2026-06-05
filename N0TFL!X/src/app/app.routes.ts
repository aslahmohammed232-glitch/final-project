import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { Product } from './product/product';
import { ItemsComponent } from './items/items';
import { Detail } from './detail/detail';

export const routes: Routes = [

    {path:"", component:Home  },
    {path:"product", component:Product},
      {path:"item", component: ItemsComponent},
    {path:"contact",component:Contact},
    {path:"detail/:id",component:Detail}
];




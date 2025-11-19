import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePage } from './home-page/home-page';
import { ItemsPage } from './items-page/items-page';
import { ItemsDetails } from './items-details/items-details';

const routes: Routes = [
  {
    path: 'HomePage',
    component: HomePage,
  },
  {
    path: 'Items',
    component: ItemsPage,
  },
  {
    path: 'ItemsDetails',
    component: ItemsDetails,
  },
  { path: '', redirectTo: 'HomePage', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}

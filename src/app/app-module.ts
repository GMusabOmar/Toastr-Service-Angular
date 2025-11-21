import {
  NgModule,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { ItemsBox } from './items-box/items-box';
import { HomePage } from './home-page/home-page';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { ItemsPage } from './items-page/items-page';
import { ItemsDetails } from './items-details/items-details';
import { clsItemService } from './Shared/ItemService';
import { clsMyToastr } from './Shared/myToastr';

@NgModule({
  declarations: [App, ItemsBox, HomePage, Header, Footer, ItemsPage, ItemsDetails],
  imports: [BrowserModule, AppRoutingModule],
  providers: [
    clsItemService,
    clsMyToastr,
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideClientHydration(withEventReplay()),
  ],
  bootstrap: [App],
})
export class AppModule {}

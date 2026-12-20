import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import {
  NativeScriptModule,
  NativeScriptFormsModule,
  NativeScriptHttpClientModule
} from '@nativescript/angular';

import { HomeComponent } from './pages/home.component';
import { SearchServicesComponent } from './pages/search-services.component';
import { FavoritesComponent } from './pages/favorites.component';
import { SettingsComponent } from './pages/settings.component';
import { VetcareService } from './services/vetcare.service';
import { SettingsService } from './services/settings.service';
import { StoreService } from './services/store.service';

@NgModule({
  declarations: [
    HomeComponent,
    SearchServicesComponent,
    FavoritesComponent,
    SettingsComponent
  ],
  imports: [
    NativeScriptModule,
    NativeScriptFormsModule,
    NativeScriptHttpClientModule
  ],
  providers: [
    VetcareService,
    SettingsService,
    StoreService
  ],
  schemas: [NO_ERRORS_SCHEMA]
})
export class AppModule {}

import { Component } from '@angular/core';
import { VetcareService, VetServiceItem } from '../services/vetcare.service';
import { StoreService } from '../services/store.service';

@Component({
  selector: 'ns-search-services',
  template: `
    <StackLayout class="p-16">
      <TextField [(ngModel)]="searchQuery" hint="Buscar servicio o vacuna..."></TextField>
      <Button text="Buscar" (tap)="onSearch()"></Button>
      <ListView [items]="results" height="180">
        <ng-template let-item="item">
          <GridLayout columns="*, auto">
            <Label col="0" [text]="item.name + ' - ' + item.category"></Label>
            <Button col="1" text="★" (tap)="onFavorite(item)"></Button>
          </GridLayout>
        </ng-template>
      </ListView>
    </StackLayout>
  `
})
export class SearchServicesComponent {
  searchQuery = '';
  results: VetServiceItem[] = [];

  constructor(
    private vetcareService: VetcareService,
    private storeService: StoreService
  ) {}

  onSearch(): void {
    this.vetcareService.searchServices(this.searchQuery).subscribe((data) => {
      this.results = data;
    });
  }

  onFavorite(item: VetServiceItem): void {
    this.storeService.addToFavorites(item);
  }
}

import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  initialVetcareState,
  vetcareReducer,
  readNowAction,
  selectReadNowItems,
  VetServiceItem,
  VetcareState
} from '../store/vetcare.store';

@Injectable({
  providedIn: 'root'
})
export class StoreService {
  private state$ = new BehaviorSubject<VetcareState>(initialVetcareState);
  private favorites$ = new BehaviorSubject<VetServiceItem[]>([]);

  getFavorites(): Observable<VetServiceItem[]> {
    return this.favorites$.asObservable();
  }

  addToFavorites(item: VetServiceItem): void {
    const current = this.favorites$.getValue();
    if (!current.some((f) => f.id === item.id)) {
      this.favorites$.next([...current, item]);
    }
  }

  dispatchReadNow(item: VetServiceItem): void {
    const nextState = vetcareReducer(this.state$.getValue(), readNowAction(item));
    this.state$.next(nextState);
  }

  selectReadNow(): Observable<VetServiceItem[]> {
    return this.state$.pipe(map((s) => selectReadNowItems(s)));
  }
}

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShopDiscountsComponent } from './shop-discounts.component';

describe('ShopDiscountsComponent', () => {
  let component: ShopDiscountsComponent;
  let fixture: ComponentFixture<ShopDiscountsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShopDiscountsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShopDiscountsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

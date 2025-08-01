import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShopNewsComponent } from './shop-news.component';

describe('ShopNewsComponent', () => {
  let component: ShopNewsComponent;
  let fixture: ComponentFixture<ShopNewsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShopNewsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShopNewsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImagesGallery } from './images-gallery';

describe('ImagesGallery', () => {
  let component: ImagesGallery;
  let fixture: ComponentFixture<ImagesGallery>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImagesGallery]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImagesGallery);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

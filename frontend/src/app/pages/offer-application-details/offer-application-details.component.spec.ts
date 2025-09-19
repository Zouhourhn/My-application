import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfferApplicationDetailsComponent } from './offer-application-details.component';

describe('OfferApplicationDetailsComponent', () => {
  let component: OfferApplicationDetailsComponent;
  let fixture: ComponentFixture<OfferApplicationDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfferApplicationDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OfferApplicationDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

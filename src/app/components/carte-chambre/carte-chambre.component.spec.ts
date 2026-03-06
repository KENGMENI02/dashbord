import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarteChambreComponent } from './carte-chambre.component';

describe('CarteChambreComponent', () => {
  let component: CarteChambreComponent;
  let fixture: ComponentFixture<CarteChambreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarteChambreComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarteChambreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

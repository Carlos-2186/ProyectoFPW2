import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MoviliarioComponent } from './moviliario.component';

describe('MoviliarioComponent', () => {
  let component: MoviliarioComponent;
  let fixture: ComponentFixture<MoviliarioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoviliarioComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MoviliarioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

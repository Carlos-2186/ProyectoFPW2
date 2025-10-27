import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormMoviliarioComponent } from './form-moviliario.component';

describe('FormMoviliarioComponent', () => {
  let component: FormMoviliarioComponent;
  let fixture: ComponentFixture<FormMoviliarioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormMoviliarioComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormMoviliarioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

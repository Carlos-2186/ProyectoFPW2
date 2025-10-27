import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormSalonesComponent } from './form-salones.component';

describe('FormSalonesComponent', () => {
  let component: FormSalonesComponent;
  let fixture: ComponentFixture<FormSalonesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormSalonesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormSalonesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

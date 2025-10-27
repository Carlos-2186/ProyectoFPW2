import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormAgentesComponent } from './form-agentes.component';

describe('FormAgentesComponent', () => {
  let component: FormAgentesComponent;
  let fixture: ComponentFixture<FormAgentesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormAgentesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormAgentesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

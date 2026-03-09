import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MistakeFormComponent } from './mistake-form.component';

describe('MistakeFormComponent', () => {
  let component: MistakeFormComponent;
  let fixture: ComponentFixture<MistakeFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MistakeFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MistakeFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

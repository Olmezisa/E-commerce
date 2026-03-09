import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MistakePoolComponent } from './mistake-pool.component';

describe('MistakePoolComponent', () => {
  let component: MistakePoolComponent;
  let fixture: ComponentFixture<MistakePoolComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MistakePoolComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MistakePoolComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

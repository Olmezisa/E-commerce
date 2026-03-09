import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MistakeListComponent } from './mistake-list.component';

describe('MistakeListComponent', () => {
  let component: MistakeListComponent;
  let fixture: ComponentFixture<MistakeListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MistakeListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MistakeListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

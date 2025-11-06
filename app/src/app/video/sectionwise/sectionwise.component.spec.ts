import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SectionwiseComponent } from './sectionwise.component';

describe('SectionwiseComponent', () => {
  let component: SectionwiseComponent;
  let fixture: ComponentFixture<SectionwiseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SectionwiseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SectionwiseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

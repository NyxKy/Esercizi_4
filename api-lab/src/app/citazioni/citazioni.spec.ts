import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Citazioni } from './citazioni';

describe('Citazioni', () => {
  let component: Citazioni;
  let fixture: ComponentFixture<Citazioni>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Citazioni],
    }).compileComponents();

    fixture = TestBed.createComponent(Citazioni);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

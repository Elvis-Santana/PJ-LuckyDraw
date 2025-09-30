import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DbSelectionCardComponent } from './db-selection-card.component';

describe('DbSelectionCardComponent', () => {
  let component: DbSelectionCardComponent;
  let fixture: ComponentFixture<DbSelectionCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DbSelectionCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DbSelectionCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

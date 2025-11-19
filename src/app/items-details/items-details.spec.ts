import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemsDetails } from './items-details';

describe('ItemsDetails', () => {
  let component: ItemsDetails;
  let fixture: ComponentFixture<ItemsDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ItemsDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ItemsDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

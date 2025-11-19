import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemsBox } from './items-box';

describe('ItemsBox', () => {
  let component: ItemsBox;
  let fixture: ComponentFixture<ItemsBox>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ItemsBox]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ItemsBox);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

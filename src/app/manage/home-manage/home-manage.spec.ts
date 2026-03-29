import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeManage } from './home-manage';

describe('HomeManage', () => {
  let component: HomeManage;
  let fixture: ComponentFixture<HomeManage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeManage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeManage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

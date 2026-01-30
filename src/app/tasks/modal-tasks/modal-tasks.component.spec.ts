import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalTasksComponent } from './modal-tasks.component';

describe('ModalTasksComponent', () => {
  let component: ModalTasksComponent;
  let fixture: ComponentFixture<ModalTasksComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModalTasksComponent]
    });
    fixture = TestBed.createComponent(ModalTasksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

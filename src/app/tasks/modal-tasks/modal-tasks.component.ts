import { Component } from '@angular/core';

@Component({
  selector: 'app-modal-tasks',
  templateUrl: './modal-tasks.component.html',
  styleUrls: ['./modal-tasks.component.css']
})
export class ModalTasksComponent {
  isOpen = false;

  open() {
    this.isOpen = true;
  }

  close() {
    this.isOpen = false;
  }
}

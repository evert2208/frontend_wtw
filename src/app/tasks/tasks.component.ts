import { Component, OnInit, ViewChild } from '@angular/core';
import { TasksService } from '../services/tasks.service';
import { ModalTasksComponent } from './modal-tasks/modal-tasks.component';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.css']
})
export class TasksComponent implements OnInit{
  public tasks: any[]=[];
   @ViewChild(ModalTasksComponent) modal!: ModalTasksComponent;
  form!: FormGroup;
   statuses = [
    { value: 'pending', label: 'Pending' },
    { value: 'inProgress', label: 'in Progress' },
    { value: 'done', label: 'Done' }
  ];

  users: any[] = [];
  constructor(private readonly taskService: TasksService,
              private readonly fb: FormBuilder
  ){}

  ngOnInit(): void {
    this.getusers();
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: [''],
      status: ['', Validators.required],
      userId: [0, Validators.required]
    });
  }

  getTasks(id: number){
    this.taskService.getTasks(id).subscribe(resp=> {
      this.tasks=resp;
    })
  }

   getusers(){
    this.taskService.getUser().subscribe(resp=> {
      this.users=resp;
    })
  }

  filterStatus(status: string){
    return this.tasks.filter(x=> x.status===status);
  }

  openModal() {
    this.modal.open();
  }

  submitForm() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.taskService.postTask(this.form.value).subscribe({
      next: ()=> console.log('se guardo correctamente'),
      error(err) {
        console.log('hay un error en la bd', err)
      },
    });
  }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class TasksService {

  public cargando: boolean= false;
  private baseUrl: string='https://localhost:44309/api';
  constructor(private http: HttpClient) { }

    getTasks(userId: number): Observable<any[]>{

    if(this.cargando){
      return of([]);
    }

    this.cargando=true;
    return this.http.get<any>(`${this.baseUrl}/task/${userId}`).pipe(
      map((resp)=> resp),
      tap(()=>{

        this.cargando=false;
      })
    );
  }
  getUser(): Observable<any[]>{

    if(this.cargando){
      return of([]);
    }

    this.cargando=true;
    return this.http.get<any>(`${this.baseUrl}/user`).pipe(
      map((resp)=> resp),
      tap(()=>{

        this.cargando=false;
      })
    );
  }

  postTask(form: any){
    return this.http.post(`${this.baseUrl}/task`, form);
  }

  puttTask(id: number, form: any){
    return this.http.put(`${this.baseUrl}/task`,id, form);
  }
}

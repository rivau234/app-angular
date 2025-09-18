import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../environments/environment.development';
import { Laptop, LaptopCreacion } from './laptop.models';
import { last, Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class LaptopService {
  constructor() { }

  private http = inject(HttpClient);
  private Urlbase = environment.apiUrl + 'api/laptops';

  public crear(laptop: LaptopCreacion){
    return this.http.post(this.Urlbase, laptop);
  }  
  public ObtenerTodos():Observable<Laptop[]>{
    return this.http.get<Laptop[]>(this.Urlbase);
  }

  public ObtenerPorId(id: number): Observable<Laptop>{
    return this.http.get<Laptop>(`${this.Urlbase}/${id}`)
  }
  public editar(id:number, laptop:LaptopCreacion):Observable<void>{
    return this.http.put<void>(`${this.Urlbase}/${id}`, laptop);
  }

  public eliminar(id:number):Observable<void>{
    return this.http.delete<void>(`${this.Urlbase}/${id}`);
  }
}

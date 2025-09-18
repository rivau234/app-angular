import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../environments/environment.development';
import { Observable } from 'rxjs';

export interface WeatherForecast{
  date: string;
  temperatureC: number;
  temperatureF: number;
  summary: string;
}

@Injectable({
  providedIn: 'root'
})
export class WeatherforecastService {

  private UrlBase = environment.apiUrl+('climas');
  constructor(private http:HttpClient) { }

  public obtenerClima(){
    return this.http.get<WeatherForecast[]>(this.UrlBase);
  }
}

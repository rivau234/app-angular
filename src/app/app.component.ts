import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WeatherForecast, WeatherforecastService } from './weatherforecast.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  climas: WeatherForecast[]=[];
  loanding = true;
  error: string | null = null;
  constructor(private weatherService: WeatherforecastService){};

  ngOnInit(): void {
    this.weatherService.obtenerClima().subscribe({
      next: (data) => {
        this.climas = data;
        this.loanding = false;
      },
      error: (err) => {
        this.error = 'error al cargar el clima';
        this.loanding = false;
      }
    });
  }
}
  

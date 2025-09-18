import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WeatherForecast, WeatherforecastService } from '../weatherforecast.service';
@Component({
  selector: 'app-landing',
  standalone: false,
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss'
})
export class LandingComponent implements OnInit {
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

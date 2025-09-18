import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LaptopService } from '../laptop.service';
import { LaptopCreacion } from '../laptop.models';
import { Router } from '@angular/router';

@Component({
  selector: 'app-crear-producto',
  standalone: false,
  templateUrl: './crear-producto.component.html',
  styleUrl: './crear-producto.component.scss'
})
export class CrearProductoComponent {
  private readonly formBuilder = inject(FormBuilder);
  laptopService = inject(LaptopService);
  router = inject(Router);

  form = this.formBuilder.group({
    nombre:['']
  })

  guardarCambio(){
    let laptop = this.form.value as LaptopCreacion;
    this.laptopService.crear(laptop).subscribe(() =>{
      this.router.navigate(["productos"]);
    });
  }
}

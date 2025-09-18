import { Component, EventEmitter, inject, Output, output } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { LaptopService } from '../laptop.service';
import { LaptopCreacion } from '../laptop.models';

@Component({
  selector: 'app-formulario-producto',
  standalone: false,
  templateUrl: './formulario-producto.component.html',
  styleUrl: './formulario-producto.component.scss'
})
export class FormularioProductoComponent {
  private readonly formBuilder = inject(FormBuilder);
  laptopService = inject(LaptopService);

  @Output()
  posteoFornulario = new EventEmitter<LaptopCreacion>
  
  form = this.formBuilder.group({
    nombre: ['']
  })
  guardarCambio(){
    let laptop = this.form.value as LaptopCreacion;
    this.posteoFornulario.emit(laptop);
    
  }

}

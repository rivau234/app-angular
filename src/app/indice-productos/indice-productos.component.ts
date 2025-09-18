import { Component, inject } from '@angular/core';
import { LaptopService } from '../laptop.service';
import { Laptop } from '../laptop.models';
@Component({
  selector: 'app-indice-productos',
  standalone: false,
  templateUrl: './indice-productos.component.html',
  styleUrl: './indice-productos.component.scss'
})
export class IndiceProductosComponent {
  laptopService = inject(LaptopService);
  laptops?: Laptop[];
  columnasAmostrar = ['nombre', 'acciones']

  constructor(){
    this.cargarProductos();
  }

  cargarProductos(){
    this.laptopService.ObtenerTodos().subscribe(laptops => {
    this.laptops = laptops;
    });
    
  }
  borrar(id:number){
    if (confirm('¿Estás seguro de que deseas eliminar esta laptop?')){
      this.laptopService.eliminar(id).subscribe(() => {
      alert('Laptop eliminada correctamente');
      this.cargarProductos();
      })
    }
  }
}

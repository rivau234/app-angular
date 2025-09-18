import { Component, inject, Input, input, numberAttribute } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { LaptopService } from '../laptop.service';
import { Laptop, LaptopCreacion } from '../laptop.models';

@Component({
  selector: 'app-editar-producto',
  standalone: false,
  templateUrl: './editar-producto.component.html',
  styleUrl: './editar-producto.component.scss'
})
export class EditarProductoComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private laptopService = inject(LaptopService);
  
  id = Number(this.route.snapshot.paramMap.get('id'));
  form: FormGroup;

  constructor(){
    this.form = this.fb.group({
      nombre:['',Validators.required]
    });

    this.laptopService.ObtenerPorId(this.id).subscribe({
      next:(laptop:Laptop)=>{
        this.form.patchValue(laptop);
      },
      error:(err)=>{
        console.error('Error al obtener la laptop:', err);
        this.router.navigate(['/productos']);
      }
    });
  }
  guardarCambios(){
    if (this.form.invalid){
      this.form.markAllAsTouched();
      return;
    }

    const laptopEditada: LaptopCreacion = this.form.value;

    this.laptopService.editar(this.id,laptopEditada).subscribe({
      next: () => {
        alert('Laptop actualizada correctamente');
        this.router.navigate(['/productos']);
      },
      error: (err) => {
        console.log('error al guardar:',err);
        alert('Error al acualizar');
      }
    });
  }
}

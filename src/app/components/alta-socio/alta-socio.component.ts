import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Socio } from 'src/app/models/Socio';
import { RespuestaMsgStatuscode } from 'src/app/respuestas/RespuestaMsgStatuscode';
import { SociosServiceService } from 'src/app/services/socios-service.service';

@Component({
  selector: 'app-alta-socio',
  templateUrl: './alta-socio.component.html',
  styleUrls: ['./alta-socio.component.css'],
})
export class AltaSocioComponent implements OnInit {
  
  altaSocioForm = new FormGroup(
    
    {
      nif: new FormControl('', [Validators.required, Validators.minLength(9), Validators.maxLength(9)]),
      nombre: new FormControl('', [Validators.required, Validators.minLength(3)]),
      apellido1: new FormControl('', [Validators.required, Validators.minLength(3)]),
      apellido2: new FormControl('', [Validators.minLength(3)]),
      telefono: new FormControl('', [Validators.required, Validators.pattern('[6-7,9]{1}[0-9]{8}')]),
      correo: new FormControl('', [Validators.required, Validators.email]),
      direccion: new FormControl('', [Validators.required])
    }
  );
  constructor(private socioService: SociosServiceService) { }

  ngOnInit(): void {
  }

  onAltaSocio () :void {
    let socioAlta : Socio = {nif:'', nombre:'', apellido1:'', apellido2:'', telefono: 0, correo:'', direccion: ''};
    socioAlta.nif = this.altaSocioForm.value.nif;
    socioAlta.nombre = this.altaSocioForm.value.nombre;
    socioAlta.apellido1 = this.altaSocioForm.value.apellido1;
    socioAlta.apellido2 = this.altaSocioForm.value.apellido2;
    socioAlta.correo = this.altaSocioForm.value.correo;
    socioAlta.telefono = this.altaSocioForm.value.telefono;
    socioAlta.direccion = this.altaSocioForm.value.direccion;


    this.socioService.altaSocio(socioAlta).subscribe((respuesta: RespuestaMsgStatuscode) => {
      if(respuesta.msg.toUpperCase() === "OK"){
        alert("El alta del socio se ha completado correctamente.");
        setTimeout(() => {
          this.altaSocioForm.setValue({nif:'', nombre:'', apellido1:'', apellido2:'', telefono: 0, correo:'', direccion: ''});
        }, 500);
      }else{
        alert("Ha ocurrido un error interno en el alta del socio.");
      }
    });
  }

}

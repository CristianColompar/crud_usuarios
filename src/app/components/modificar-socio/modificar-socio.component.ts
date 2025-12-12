import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Socio } from 'src/app/models/Socio';
import { RespuestaMsgStatuscode } from 'src/app/respuestas/RespuestaMsgStatuscode';
import { SociosServiceService } from 'src/app/services/socios-service.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-modificar-socio',
  templateUrl: './modificar-socio.component.html',
  styleUrls: ['./modificar-socio.component.css']
})
export class ModificarSocioComponent implements OnInit {

  modificarSocioForm = new FormGroup(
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

  nifReadOnly: boolean = true;
  socioActivo : Socio = {nif:'', nombre:'', apellido1:'', apellido2:'', telefono: 0, correo:'', direccion: ''};

  constructor(private socioService: SociosServiceService, private route: ActivatedRoute, private router: Router) {
    this.route.params.subscribe((params) => {
      this.modificarSocioForm.setValue(params);
      this.socioActivo = this.modificarSocioForm.value;
    });
  }

  ngOnInit(): void {
  }

  onModificarSocio(){
      this.socioService.modificarSocio(this.modificarSocioForm.value).subscribe((respuesta: RespuestaMsgStatuscode) => {
        if(respuesta.msg.toUpperCase() === "OK"){
          this.socioActivo = this.modificarSocioForm.value;
          alert("El socio se ha modificado correctamente.");
        }else{
          alert("Ha ocurrido un error interno al modificar el socio.");
        }
      });
  }

  onVolverBuscarSocio(){
    this.router.navigate(['/buscarSocios', this.socioActivo]);
  }

  // onBuscarSocio(){
  //   let nifSocio: string = this.modificarSocioForm.value.nif;
  //   this.socioService.buscarSocioNif(nifSocio).subscribe(socioEncontrado => {
  //     if(socioEncontrado !== null){
  //       this.modificarSocioForm.setValue(socioEncontrado);
  //       this.socioEncontrado = socioEncontrado;
  //     }else{
  //       alert(`No se ha encontrado el socio con nif ${nifSocio}`);
  //       this.modificarSocioForm.reset();
  //       this.socioEncontrado = {nif:'', nombre:'', apellido1:'', apellido2:'', telefono: 0, correo:'', direccion: ''};
  //     }
  //   });
  // }

}

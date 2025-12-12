import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { SociosServiceService } from 'src/app/services/socios-service.service';
import { MatTableDataSource } from '@angular/material/table';
import { Router, ActivatedRoute } from '@angular/router';
import { HistorialPagosService } from 'src/app/services/historialPagosService/historial-pagos.service';
import { Socio } from 'src/app/models/Socio';
import { RespuestaMsgStatuscode } from 'src/app/respuestas/RespuestaMsgStatuscode';

@Component({
  selector: 'app-buscar-socio',
  templateUrl: './buscar-socio.component.html',
  styleUrls: ['./buscar-socio.component.css']
})
export class BuscarSocioComponent implements OnInit {
  
  buscarSociosForm = new FormGroup(
    {
      nombre: new FormControl('', [Validators.required]),
      apellido1: new FormControl(''),
      apellido2: new FormControl('')
    }
  );

  idSocio: string = '';
  socios: any[] = [];
  dataSource: any;
  nombresColumnas= ['nif', 'nombre', 'apellidos', 'mail', 'telefono', 'direccion', 'info', 'borrar', 'modificar'];  //propiedades del socio
  mostrarMesesPagados: boolean = false;
  socioSeleccionado: any;
  historialPagos = new MatTableDataSource();
  nombresMeses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']

  constructor(private socioService: SociosServiceService, private router: Router, private activeRoute: ActivatedRoute,
              private historialPagosService: HistorialPagosService) {
    this.dataSource = new MatTableDataSource(this.socios);

    //comprobamos si hay params:
    this.activeRoute.params.subscribe((params) => {
      if(params !== null && params['nif'] !== undefined){
        this.socios.push(params);
        this.dataSource = new MatTableDataSource(this.socios);
      }
    });
  }
  
  ngOnInit(): void {
  }

  // buscarSocios(){
  //   this.mostrarMesesPagados = false;
  //   this.socios = [];
  //   this.socioService.buscarSocios(this.buscarSociosForm)
  //   .then(querySnapshot => {
  //     querySnapshot.forEach((doc) => {
  //       this.socios.push(doc.data());
  //       this.idSocio = doc.id;
  //     });
      
  //     this.dataSource = new MatTableDataSource(this.socios);
  //     if(this.socios.length < 1){
  //       alert("No se ha encontrado ningún socio");
  //     }
  //   }).catch(error => {
  //     console.log("error en la búsqueda de usuarios");
  //     console.log(error);
  //     alert("Ha ocurrido un error interno en la búsqueda de usuarios");
  //   });
  // }

  onBuscarSocios(){

    if(this.buscarSociosForm.value.nombre.length < 1){
      alert("El campo nombre es obligatorio para realizar una búsqueda");
      return;
    }

    this.mostrarMesesPagados = false;
    this.socioService.buscarSocios(this.buscarSociosForm).subscribe(sociosEncontrados => {
      this.socios = sociosEncontrados;
      this.dataSource = new MatTableDataSource(this.socios);
      if(this.socios.length < 1){
        alert("No se ha encontrado ningún socio");
      }
    });

  }

  onBorrarSocio(socioBaja:any){
    if(confirm(`Está seguro de que desea eliminar al socio con nif ${socioBaja.nif}?`)){
      this.socioService.bajaSocio(socioBaja.nif).subscribe((ok : RespuestaMsgStatuscode) => {

        if(ok.msg.toUpperCase() === "OK"){
          alert("El socio se ha dado de baja correctamente.");
  
          //actualizamos el grid de usuarios:
          let index = 0;
          let encontrado: boolean = false;

          for(let i = 0; i < this.socios.length; i++){
            if(this.socios[i].nif.toUpperCase() === socioBaja.nif.toUpperCase()){
              encontrado = true;
              break;
            }else{
              index++;
            }
          }
          
          if (encontrado) {
            this.socios.splice(index, 1);
          }

          this.dataSource = new MatTableDataSource(this.socios);

        }else{
          alert("Ha ocurrido un error interno en la baja del socio.");
        }
      })
    }
  }

  onModificarSocio(socio: Socio){
    this.router.navigate(['/modificarSocio', socio]);
  }

  onVerDetallesSocio(socio: any){
    
    this.historialPagosService.obtenerHistorialPagosSocio(socio.nif).subscribe(arrayHistorialPagosSocio => {
      
      arrayHistorialPagosSocio.forEach((historialSiguiente: any) => {
        let mesAux: string = historialSiguiente.mes;
        let d : Date = new Date(mesAux);
        historialSiguiente.mes = this.nombresMeses[d.getMonth()];
        historialSiguiente.pagado = historialSiguiente.pagado == 'S' ? true : false;
      });

      this.historialPagos = new MatTableDataSource(arrayHistorialPagosSocio);
    });

    this.mostrarMesesPagados = true;
    this.socioSeleccionado = socio;
    
  }

}

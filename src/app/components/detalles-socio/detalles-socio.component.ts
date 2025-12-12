import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute } from "@angular/router";
import { Socio } from 'src/app/models/Socio';
import { HistorialPagosSocio } from 'src/app/models/HistorialPagosSocio';
import { HistorialPagosService } from 'src/app/services/historialPagosService/historial-pagos.service';
import { SociosServiceService } from 'src/app/services/socios-service.service';
import { RespuestaMsgStatuscode } from 'src/app/respuestas/RespuestaMsgStatuscode';

@Component({
  selector: 'app-detalles-socio',
  templateUrl: './detalles-socio.component.html',
  styleUrls: ['./detalles-socio.component.css']
})
export class DetallesSocioComponent implements OnInit {

  @Input() socio: Socio = {nif:'', nombre:'', apellido1:'', apellido2:'', telefono: 0, correo:'', direccion: ''};
  @Input() historialPagos: any = new MatTableDataSource();

  nombresColumnas= ['nomMes', 'pagado', 'marcarPagado'];
  

  constructor(private ruta: ActivatedRoute, private socioService: SociosServiceService, 
              private historialPagosService: HistorialPagosService ) { }

  ngOnInit(): void { }

  onMarcarMesPagado(mes: any){ 

    this.historialPagosService.marcarMesPagado(mes.id).subscribe((resp: RespuestaMsgStatuscode) => {
      if(resp !== null && resp.msg !== undefined && resp.msg.toUpperCase() === 'OK'){
        mes.pagado = true;
        alert("El mes se ha actualizado a pagado correctamente.");
      }
    })

  }

  crearMesNuevo(mesSiguiente: any): void{ }

}

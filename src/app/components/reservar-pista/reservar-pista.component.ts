import { OnInit, Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Pista } from "src/app/models/Pista";
import { Observable } from 'rxjs';
import { SociosServiceService } from 'src/app/services/socios-service.service';
import { ReservaPistasServiceService } from 'src/app/services/reservaPistasService/reserva-pistas-service.service';
import { Reserva } from 'src/app/models/Reserva';
import { RespuestaMsgStatuscode } from 'src/app/respuestas/RespuestaMsgStatuscode';

@Component({
  selector: 'app-reservar-pista',
  templateUrl: './reservar-pista.component.html',
  styleUrls: ['./reservar-pista.component.css']
})
export class ReservarPistaComponent implements OnInit {

  reservaForm = new FormGroup(
    {
      nif: new FormControl('', [Validators.required, Validators.minLength(9), Validators.maxLength(9)]),
      pista: new FormControl({}, [Validators.required]),
      diaReserva: new FormControl('', [Validators.required]),
      horaReserva: new FormControl('', [Validators.required]),
    }
  );

  noExisteReserva: boolean = false;
  pistas : Pista [] = [];
  horas: string [] = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"];

  constructor(private reservarPistaService: ReservaPistasServiceService, private sociosService: SociosServiceService) { }

  ngOnInit(): void {
    this.obtenerPistas().subscribe((pistasBD: Pista[]) => {
      pistasBD.forEach(pistaSiguiente => {
        this.pistas.push(pistaSiguiente);
      });

    });
  }

  onCrearReserva(){
    //primero comprobamos si el nif existe:
    this.sociosService.buscarSocioNif(this.reservaForm.value.nif).subscribe(socio => {
      if(socio === null){
        alert("El socio no existe y no se puede crear la reserva, por favor, introduzca el nif de un socio existente");
      }else{
        //creamos la reserva
        let horaReserva: string = this.reservaForm.value.horaReserva;
        let stringDate: string = `${this.reservaForm.value.diaReserva.getMonth()+1}-${this.reservaForm.value.diaReserva.getDate()}-${this.reservaForm.value.diaReserva.getFullYear()} ${horaReserva}`;
        let fechaReserva: Date = new Date(stringDate);
        let reserva: Reserva = {id: 0, nif: this.reservaForm.value.nif, pista:this.reservaForm.value.pista, fecha: fechaReserva};
        this.reservarPistaService.crearReserva(reserva).subscribe((resp: RespuestaMsgStatuscode) => {
          if(resp.statusCode === "OK"){
            alert("La reserva se ha creado correctamente");
          }else if(resp.statusCode === "INTERNAL_SERVER_ERROR"){
            alert("Ha ocurrido un error interno en la creación de la reserva");
          }
        });
      }
    });
    
  }

  obtenerPistas(): Observable<any>{
    return this.reservarPistaService.obtenerPistas();
  }

  onComprobarReserva(){
    let horaReserva: string = this.reservaForm.value.horaReserva;
    let stringDate: string = `${this.reservaForm.value.diaReserva.getMonth()+1}-${this.reservaForm.value.diaReserva.getDate()}-${this.reservaForm.value.diaReserva.getFullYear()} ${horaReserva}`;
    let fechaReserva: Date = new Date(stringDate);
    let reserva: Reserva = {id: 0, nif: this.reservaForm.value.nif, pista:this.reservaForm.value.pista, fecha: fechaReserva};
    this.reservarPistaService.obtenerReservas(reserva).subscribe((arrayReservas: Reserva[]) => {
      // arrayReservas.forEach((reservaSiguiente: Reserva) => {
      //   let fechaReserva : Date = new Date(reservaSiguiente.fecha);
      // });

      if(arrayReservas != null && arrayReservas != undefined && arrayReservas.length > 0){
        this.noExisteReserva = false;
        alert("El socio ya tiene una reserva de la pista seleccionada para el día y hora seleccionados");
      }else{
        this.noExisteReserva = true;
      }
    });
  }

  onChangeCampo(){
    this.noExisteReserva = false;
  }

}

import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Reserva } from 'src/app/models/Reserva';

@Injectable({
  providedIn: 'root'
})
export class ReservaPistasServiceService {

  url: string = "http://localhost:7000";
  cabeceras: HttpHeaders = new HttpHeaders({'Content-type':'application/json'});

  constructor(private http: HttpClient) { }

  obtenerPistas(): Observable<any>{
      let urlBuscar = this.url+`/socios/obtenerPistas`;
      return this.http.get(urlBuscar);
  }

  obtenerReservas(reserva: Reserva): Observable<any>{
    let urlBuscar = this.url+`/socios/obtenerReservas`;
    return this.http.post(urlBuscar, reserva, {headers: this.cabeceras});
  }

  crearReserva(reserva: Reserva): Observable<any>{
    let urlCrearReserva = this.url+`/socios/crearReserva`;
    return this.http.post(urlCrearReserva, reserva, {headers: this.cabeceras});
  }
}

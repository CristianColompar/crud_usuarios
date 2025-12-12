import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class HistorialPagosService {

  url: string = "http://localhost:7000";
  cabeceras: HttpHeaders = new HttpHeaders({'Content-type':'application/json'});

  constructor(private http: HttpClient) { }

  // async obtenerHistorialPagosSocio(nif: string){
  //   return await this.angularFirestore.collection(`/historialPagos/${nif}/meses`).get();
  // }

  marcarMesPagado(idMes: number): Observable<any>{
    let urlMarcarMesPagado = this.url+`/socios/marcarMesPagado?id=${idMes}`;
    return this.http.post(urlMarcarMesPagado, null, {headers: this.cabeceras});
  }

  obtenerHistorialPagosSocio(nifSocio: string): Observable<any>{
    let urlBuscar = this.url+`/socios/obtenerHistorialPagos?nif=${nifSocio}`;
    return this.http.get(urlBuscar);
  }
}

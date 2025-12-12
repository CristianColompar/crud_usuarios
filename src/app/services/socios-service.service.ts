import { Injectable } from '@angular/core';
import { AngularFirestore, DocumentReference as docReference } from '@angular/fire/compat/firestore';
import { map, Observable } from 'rxjs';
import { collection, query, where, getDocs, QuerySnapshot, doc, updateDoc, DocumentData, DocumentReference, addDoc, deleteDoc } from "firebase/firestore";
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Socio } from '../models/Socio';

@Injectable({
  providedIn: 'root'
})
export class SociosServiceService {
  
  url: string = "http://localhost:7000";
  cabeceras: HttpHeaders = new HttpHeaders({'Content-type':'application/json'});

  constructor(private http: HttpClient) { }
  
  buscarSocios(buscarSociosForm: any): Observable<any>{

    let apellido1 = buscarSociosForm.value.apellido1;
    let apellido2 = buscarSociosForm.value.apellido2;

    let urlBuscar = this.url+`/socios/obtenerSociosNombre?nombre=${buscarSociosForm.value.nombre}`;

    if(apellido1 !== null && apellido1.length > 0){
      urlBuscar += `&apellido1=${apellido1}`;
    }

    if(apellido2 !== null && apellido2.length > 0){
      urlBuscar += `&apellido2=${apellido2}`;
    }

    return this.http.get(urlBuscar);
  }

  buscarSocioNif(nifSocio: string): Observable<any>{
    let urlBuscar = this.url+`/socios/obtenerSocioNif?nifSocio=${nifSocio}`;
    return this.http.get(urlBuscar);
  }

  bajaSocio(nifSocio: string): Observable<any>{
    let urlBajaSocio = this.url + `/socios/borrarSocio?nifSocio=${nifSocio}`;
    return this.http.post(urlBajaSocio, null, {headers: this.cabeceras});
  }

  altaSocio(socio:any): Observable<any>{
    let urlAltaSocio = this.url + '/socios/altaSocio';
    return this.http.post(urlAltaSocio, socio, {headers: this.cabeceras});
  }

  modificarSocio(socioModificar: Socio): Observable<any>{
    let urlAltaSocio = this.url + '/socios/modificarSocio';
    return this.http.post(urlAltaSocio, socioModificar, {headers: this.cabeceras});
  }

}

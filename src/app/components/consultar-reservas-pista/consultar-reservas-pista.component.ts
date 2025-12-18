import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-consultar-reservas-pista',
  templateUrl: './consultar-reservas-pista.component.html',
  styleUrls: ['./consultar-reservas-pista.component.css']
})
export class ConsultarReservasPistaComponent implements OnInit {

  constructor() { }

  today: Date = new Date();

  pistas: number [] = [1,2,3,4,5,6,7,8,9,10];
  horas: number [] = [8,9,10,11,12,13,14,15,16,17,18,19,20,21];
  map = new Map<string, boolean>();

  consultarReservasForm = new FormGroup(
      {
        diaReservas: new FormControl('', [Validators.required])
      }
    );

  ngOnInit(): void {
  }

  onComprobarReservasDia(){
    let key = `${this.pistas[0]}_${this.horas[0]}`;
    this.map.set(key, true);
    console.log(this.map);
    console.log(this.map.get(key));
    console.log(this.map.get(`${this.pistas[1]}_${this.horas[0]}`));
  }

}

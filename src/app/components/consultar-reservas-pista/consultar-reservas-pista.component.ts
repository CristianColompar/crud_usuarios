import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-consultar-reservas-pista',
  templateUrl: './consultar-reservas-pista.component.html',
  styleUrls: ['./consultar-reservas-pista.component.css']
})
export class ConsultarReservasPistaComponent implements OnInit {

  constructor() { }

  consultarReservasForm = new FormGroup(
      {
        diaReservas: new FormControl('', [Validators.required])
      }
    );

  ngOnInit(): void {
  }

  onComprobarReservasDia(){

  }

}

import { Component, Input, OnInit } from '@angular/core';
import { FormGroup, FormGroupDirective } from '@angular/forms';

@Component({
  selector: 'app-form-socio',
  templateUrl: './form-socio.component.html',
  styleUrls: ['./form-socio.component.css']
})
export class FormSocioComponent implements OnInit {

  socioForm: FormGroup = new FormGroup({});
  @Input() isReadOnly: boolean = false;
  
  constructor(private rootFormGroup: FormGroupDirective) {}

  ngOnInit(): void {
    this.socioForm = this.rootFormGroup.control;
  }

}

import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { RouterModule, Routes } from '@angular/router';

import { AngularFireModule } from "@angular/fire/compat";
import { environment } from "src/environments/environment";
import { AngularFirestore } from "@angular/fire/compat/firestore";
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import { MatTooltipModule } from "@angular/material/tooltip";
import { AltaSocioComponent } from './components/alta-socio/alta-socio.component';
import { ModificarSocioComponent } from './components/modificar-socio/modificar-socio.component';
import { HeaderComponent } from "./components/header/header.component";
import { HomeComponent } from './components/home/home.component';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import {MatSelectModule} from '@angular/material/select';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { FormSocioComponent } from './components/form-socio/form-socio.component';
import { BuscarSocioComponent } from './components/buscar-socio/buscar-socio.component';
import { MatTableModule } from '@angular/material/table';
import { DetallesSocioComponent } from './components/detalles-socio/detalles-socio.component';
import { ReservarPistaComponent } from './components/reservar-pista/reservar-pista.component';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { ConsultarReservasPistaComponent } from './components/consultar-reservas-pista/consultar-reservas-pista.component';

//Crear el array de rutas
const misRutas: Routes = [
  {path:'home', component:HomeComponent},
  {path:'altaSocio', component:AltaSocioComponent},
  {path:'modificarSocio', component:ModificarSocioComponent},
  {path:'buscarSocios', component:BuscarSocioComponent},
  {path:'detalleSocio', component:DetallesSocioComponent},
  {path:'reservarPista', component:ReservarPistaComponent},
  {path:'consultarReservasPista', component:ConsultarReservasPistaComponent},
  {path:'', pathMatch: 'full', redirectTo:'home'}
];



@NgModule({
  declarations: [
    AppComponent,
    AltaSocioComponent,
    ModificarSocioComponent,
    HeaderComponent,
    HomeComponent,
    FormSocioComponent,
    BuscarSocioComponent,
    DetallesSocioComponent,
    ReservarPistaComponent,
    ConsultarReservasPistaComponent
  ],
  imports: [
    BrowserModule,
    NoopAnimationsModule,
    AngularFireModule.initializeApp(environment.firebase),
    MatButtonModule,
    RouterModule.forRoot(misRutas),
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatIconModule,
    MatTooltipModule,
    MatTableModule,
    HttpClientModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  providers: [AngularFirestore],
  bootstrap: [AppComponent]
})
export class AppModule { 
  altaSocioForm = new FormControl('');
}

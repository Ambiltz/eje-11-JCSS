import { Component, OnInit } from '@angular/core';
import { MascotaService } from '../../services/mascota.service';
import { MascotaModel } from '../../models/mascota.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-mascota',
  imports: [FormsModule],
  templateUrl: './mascota.html',
  styleUrl: './mascota.css',
})
export class Mascota implements OnInit{
    //requerimos el listado de mascotas
    mascotas:MascotaModel[]=[];
    //una mascota para trabajar con el registro
    mascota:MascotaModel={
        id:0,
        nombre:"",
        edad:0
    }
    
    //saber si estamos en edicion o guardar la mascota
    enEdicion=false;
    //Como inyectamos en servicio  -  Mascota Service
    constructor(private mascotaService:MascotaService){

    }
    ngOnInit(): void {
      this.listar();
  }

  listar(){
    //Listado de mascotas
    this.mascotas=this.mascotaService.findAll();
  }

  guardar(){
    // Guardar mascota nueva
    if(this.enEdicion){
      //Debemos editar
      this.enEdicion=false;
    
    }else {
      this.mascotaService.save({
        ...this.mascota
      });
    }
    this.limpiar();
    //const mascotaNueva:MascotaModel={
     //   id:this.mascota.id,
     // nombre:this.mascota.nombre,
      //    edad:this.mascota.edad
   // }
    //this.mascotaService.save(mascotaNueva);
    
  }

  actualizar(mascotaActualizar:MascotaModel){
      //Debo mostrar datos en el formulario
      this.mascota=mascotaActualizar;
      this.enEdicion=true;
  }

  eliminar(id:number){
    this.mascotaService.delete(id);
    this.listar();
  }
  limpiar(){
    this.mascota={
      id:0,
      nombre:'',
      edad:0
    }
  }
}

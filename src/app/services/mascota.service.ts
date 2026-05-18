import { Injectable } from '@angular/core';
import { Mascota } from '../components/mascota/mascota';
import { MascotaModel } from '../models/mascota.model';

@Injectable({
  providedIn: 'root',
})
export class MascotaService {
  //datos de memory, sin consumoo de API
  
  mascotas:MascotaModel[]=[];
  idContador=0;
  constructor(){
    //iniciamos algunas mascotas
    this.mascotas=[
      {id:1, nombre:"Manchas", edad:52},
      {id:2, nombre:"Tovarich", edad:49},
      {id:3, nombre:"Anaqui", edad:30}
    ]
    this.idContador=2;
  }
  findByid(){

  }
  findAll(){
      return this.mascotas;
  }
  save(nuevaMascota:MascotaModel){
    nuevaMascota.id=this.idContador++;  
    this.mascotas.push(nuevaMascota);
  }
  delete(id:number){
    //Como eliminamos una casilla de un arreglo
    //en la API in Memory como se elimina un registro
    //el filter egresa un arreglo con los elementos
    this.mascotas=this.mascotas.filter((mascota)=>mascota.id!=id);
    
  }
  update(mascotaUpdate:MascotaModel){
    //como obtener e indice de las mascotas 
    const indiceActualizar = this.mascotas.findIndex((mascotas)=>mascotaUpdate.id)
    //Remplazar el contenido de la casilla
    this.mascotas[indiceActualizar]=mascotaUpdate;

  }
}

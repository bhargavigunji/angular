import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Iuser } from './iuser';

@Injectable({
  providedIn: 'root'
})
export class CrudService {

  baseUrl:string ="http://localhost:3000/Users";

  constructor(private http:HttpClient) { }



  getData(){
    return this.http.get<Iuser[]>(this.baseUrl);
  }
  postData(data:Iuser){

    return this.http.post(this.baseUrl,data);
  }

  getDataById(id:number){
    return this.http.get<Iuser>(`${this.baseUrl}/${id}`);
  }
}

import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { User } from '../user';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-tdf',
  imports: [FormsModule,JsonPipe],
  templateUrl: './tdf.component.html',
  styleUrl: './tdf.component.scss'
})
export class TDFComponent implements OnInit {
  userObject : User={};

  onSubmit(userForm:NgForm){
    console.log(userForm.value);
  }


  ngOnInit(): void {
    //this.userObject={

     // firstName :"Bhargavi",
    //lastName :"Gunji",
    //email:"bg@gmail.com",
    //password:1234,
    //isCheck:true,

    //}
  }

  setValues(userForm:NgForm){
    let obj={
    firstName :"Bhar",
    lastName :"Gunji",
    email:"bg@gmail.com",
    password:1234,
    isCheck:true,
    }
    userForm.setValue(obj);
  }
  
  patchValues(userForm:NgForm){
    let obj={
    firstName :"Bhar",
    lastName :"Gunji",
    email:"bg@gmail.com",
    
    }
    userForm.control.patchValue(obj);
  }
resetValues(userForm:NgForm){
  userForm.reset();
  //userForm.resetForm();
}
}
 
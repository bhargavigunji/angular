import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-forms',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './reactive-forms.component.html',
  styleUrl: './reactive-forms.component.scss'
})
export class ReactiveFormsComponent {
  reactiveForm: FormGroup;

  /*
  constructor(){
    this.reactiveForm= new FormGroup({
      firstname: new FormControl(""),
      lastname: new FormControl(""),
      email: new FormControl(""),
      password: new FormControl(),
      isChecked: new FormControl(),
      address: new FormGroup({
        street: new FormControl(""),
        city : new FormControl(""),
        pincode : new FormControl(),
      })
    })
    //to disable form control
    //this.reactiveForm.controls['isChecked'].disable();
  }
  */

  constructor(private fb: FormBuilder){
    this.reactiveForm= this.fb.group({
      firstname: ['', [Validators.required,Validators.pattern("^[a-zA-Z]+$")]],
      lastname: ['',[Validators.required, Validators.minLength(10)]],
      email: ['',[Validators.required, Validators.maxLength(15), Validators.email]],
      password: ['',[Validators.required]],
      isChecked: [''],
      address:this.fb.group ({
        street: [''],
        city : [''],
        pincode : [''],
      }),
      skills : this.fb.array([])

    })
  }

  get skills():FormArray{
    return this.reactiveForm.get("skills") as FormArray
  }
  
  newSkill(): FormGroup{
    return this.fb.group({
      skill :''

    })
    
  }

  addSkill(){
    this.skills.push(this.newSkill());
  }

  deleteSkill(i:number){
    this.skills.removeAt(i)
  }




  //using formBuilder


  onSubmit(){
    console.log(this.reactiveForm.value);
  }


  setValues(){
    this.reactiveForm.setValue({
      firstname:"Bhar",
      lastname: "Gunji",
      email: "bg@gmail.com",
      password : 123,
      isChecked: true,
      address:{
        street: "jaylaxmi",
        city:"hyd",
        pincode: 1234
      }
    })
    
  }

  resetForm(){
    this.reactiveForm.reset();
  }


  patchValues(){
    this.reactiveForm.patchValue({
      firstname:"Bhar",
      lastname: "Gunji",
      email: "bg@gmail.com",
    })
  }

  //patchvalue menthod to update single control value
  /*
  patchValues(){

    this.reactiveForm.controls['firstname'].patchValue('gun');

  }*/

 //to reset single form control
 /*
 resetForm(){
  this.reactiveForm.controls['firstname'].reset();
 } 
 */
  



}

import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CrudComponent } from '../crud/crud.component';
import { CrudService } from '../crud.service';

@Component({
  selector: 'app-add-user',
  imports: [ReactiveFormsModule],
  templateUrl: './add-user.component.html',
  styleUrl: './add-user.component.scss'
})
export class AddUserComponent {

  addUserForm :FormGroup;


  constructor(private router: Router, private fb: FormBuilder, private crud:CrudService){
    this.addUserForm= this.fb.group({
      name: [''],
      username: [''],
      email :['']
    })
  }

  onSubmit(){
    console.log(this.addUserForm.value);
    this.crud.postData(this.addUserForm.value).subscribe(res=>{
      this.router.navigateByUrl('CRUD')
    })
  }
  onCancel(){
    this.router.navigateByUrl('CRUD');
  }

}

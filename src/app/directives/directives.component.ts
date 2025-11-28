import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { DataBindingComponent } from '../data-binding/data-binding.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-directives',
  imports: [NgIf,FormsModule],
  templateUrl: './directives.component.html',
  styleUrl: './directives.component.scss'
})
export class DirectivesComponent {
  
  isChecked:boolean=false;
  
  isInput:boolean=true;

  input1:String="";
  input2:String="";
  
  onClick(){

    this.isChecked=!this.isChecked; 
}
show(){
this.isInput=true;
}

hide(){
this.isInput=false;
}




}

import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-data-binding',
  imports: [CommonModule,FormsModule],
  templateUrl: './data-binding.component.html',
  styleUrl: './data-binding.component.scss'
})
export class DataBindingComponent {
  name :String="Bhargavi";
  department:String ="Computer Science";
  random ="";

onSave(){
  alert("Data is saved");
}


onChange(){
  alert("Value is changed")
}


}

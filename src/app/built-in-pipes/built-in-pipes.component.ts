import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { of } from 'rxjs';
import { CustomPipePipe } from '../custom-pipe.pipe';
import { PurePipe } from '../pure.pipe';
import { ImpurePipe } from '../impure.pipe';

@Component({
  selector: 'app-built-in-pipes',
  imports: [CommonModule,CustomPipePipe,PurePipe, ImpurePipe],
  templateUrl: './built-in-pipes.component.html',
  styleUrl: './built-in-pipes.component.scss'
})
export class BuiltInPipesComponent {

  mobileNumber:any= 5735370740;

  angularPipes: string="This is an Example for Pipes";

  personData={
    name: 'John',
    age: 20,
    city:'mumbai'
  }
currentDate: Date= new Date();

items= of(['Apple','Banana','Mango'])

}

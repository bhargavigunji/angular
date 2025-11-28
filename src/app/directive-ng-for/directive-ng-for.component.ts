import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-directive-ng-for',
  imports: [CommonModule],
  templateUrl: './directive-ng-for.component.html',
  styleUrl: './directive-ng-for.component.scss'
})
export class DirectiveNgForComponent {

  employees:any[]=[
    {empName:"John",empNum:101,empEmail:"John@gmail.com",empDept:"IT"},
    {empName:"Bob",empNum:102,empEmail:"Bob@gmail.com",empDept:"HR"},
    {empName:"Peter",empNum:103,empEmail:"Peter@gmail.com",empDept:"QA"}
  ]
}

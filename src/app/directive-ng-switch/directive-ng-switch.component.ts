import { CommonModule, NgSwitch } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-directive-ng-switch',
  imports: [CommonModule,NgSwitch],
  templateUrl: './directive-ng-switch.component.html',
  styleUrl: './directive-ng-switch.component.scss'
})
export class DirectiveNgSwitchComponent {
 grade:number=0;

 set(x:number){
  this.grade=x;
 }
}

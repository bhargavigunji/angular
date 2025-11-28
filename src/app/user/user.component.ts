import { AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component, DoCheck, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { Router,RouterLink } from '@angular/router';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.scss'
})
export class UserComponent implements OnChanges,OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  constructor(private router: Router){
    console.log("Constructor is called");
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log("1. ngOnChange is called");
  }

  ngOnInit(): void {
    //use for API call
    console.log("2. ngOnInit is called");
  }

  ngDoCheck(): void {
    // use for every call 
    console.log("3. ngDoCheck is called");
  }

  ngAfterContentInit(): void {
    console.log("4. ngAfterContentInit is called");
  }

  ngAfterContentChecked(): void {
    console.log("5. ngAfterContentChecked is called");
  }

  ngAfterViewInit(): void {
    console.log("6. ngAfterViewInit is called");
  }

  ngAfterViewChecked(): void {
    console.log("7. ngAfterViewChecked is called");
  }

  ngOnDestroy(): void {
    console.log("8. ngOnDestroy is called");
  }

















  loginData(){


    //after user basic verfication logic
    //1.router navigatebyurl
    //this.router.navigateByUrl('directives')
    
    //2.router navigate
    this.router.navigate(['directives']);

  }

}

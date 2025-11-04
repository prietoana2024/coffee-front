import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-thanks-register',
  standalone: true,
  imports: [],
  templateUrl: './thanks-register.component.html',
  styleUrl: './thanks-register.component.css'
})
export class ThanksRegisterComponent {

  userName:string|null='';
 firstname:string|null='';
  name:string[]=[];

  constructor(private route:ActivatedRoute){

    //this.route.params.subscribe(params=>this.userName);
    this.route.queryParams.subscribe(params=>{
      console.log(params['name']);
      this.name=params['name'];
      this.userName=params['name'];
    })
  }

  ngOnInit(){
    //this.userName=this.route.snapshot.paramMap.get('name');

    //console.log(this.userName);

    this.route.queryParams.subscribe(params=>{
      console.log(params['name']);
      this.userName=params['name'];
      this.firstname=params['firstname'];
    })

  }
}

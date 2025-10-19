import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl ,Validators, FormBuilder} from '@angular/forms';
import { RouterOutlet, } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,ReactiveFormsModule,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  contactForm:FormGroup;
  constructor(private fb:FormBuilder){
    let controls={
      name :new FormControl('',[
        Validators.required,
        Validators.minLength(3),
        Validators.pattern('/^[A-Z]/')
      ]),
      email :new FormControl('',[
        Validators.required,
        Validators.email
      ]),
      subject :new FormControl('',[
        Validators.required,
      ]),
      message :new FormControl('',[
        Validators.required,
      ])
    }
    this.contactForm=this.fb.group(controls);
  }
  send(){

  }
}

import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CustomRegex } from './shared/validators/custom-regex';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  title = 'regForm_5';
  registerForm!:FormGroup;
  constructor(){

  }
  ngOnInit(): void {
    this.cretegegisterForm();
    this.setPasswordHandler();
    this.account['ConfirmPassword'].valueChanges.subscribe(confirmpasswordvalue=>{
      let passwordvalue=this.account['password'].value;
      if(passwordvalue===confirmpasswordvalue){
        this.account['ConfirmPassword'].setErrors(null)
      }else{
        this.account['ConfirmPassword'].setErrors({
          passwordMatch:'Password and confirm Password should be same'
        })
      }
    })
   
  }
  
  cretegegisterForm(){
    this.registerForm=new FormGroup({
      personalInfo:new FormGroup({
        firstname:new FormControl(null,[Validators.required,Validators.minLength(2),Validators.maxLength(50)]),
        lastname:new FormControl(null,[Validators.required,Validators.minLength(2),Validators.maxLength(50)]),
        phone:new FormControl(null,[Validators.required,Validators.pattern(/^[6-9]\d{9}$/)])
      }),

      account:new FormGroup({
        email:new FormControl(null,[Validators.required,Validators.pattern(CustomRegex.email)]),
        password:new FormControl(null,[Validators.required,Validators.pattern(CustomRegex.password)]),
        ConfirmPassword:new FormControl({
          value:null,
          disabled:true
        })
      }),

      profile:new FormGroup({
        bio:new FormControl(null,[Validators.required,Validators.maxLength(200)]),
        website:new FormControl(null,[Validators.required])
      })
    })
  }

  get personalInfo(){
    return (this.registerForm.get('personalInfo') as FormGroup).controls
  }

  get account(){
    return (this.registerForm.get('account') as FormGroup).controls
  }

  get profile(){
    return (this.registerForm.get('profile') as FormGroup).controls
  }

  setPasswordHandler(){
     this.account['password'].valueChanges.subscribe(()=>{
      if(this.account['password'].valid){
        this.account['ConfirmPassword'].enable()
      }else{
        this.account['ConfirmPassword'].reset();
        this.account['ConfirmPassword'].disable();
      }
    })
  }

  onAddForm(){
    if(this.registerForm.invalid){
      this.registerForm.markAllAsTouched();
    }else{
      console.log(this.registerForm.value);
    }
  }
}
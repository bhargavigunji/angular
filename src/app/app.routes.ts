import { Routes } from '@angular/router';
import { UserComponent } from './user/user.component';
import { DataBindingComponent } from './data-binding/data-binding.component';
import { AttributeDirectiveComponent } from './attribute-directive/attribute-directive.component';
import { DirectivesComponent } from './directives/directives.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { BuiltInPipesComponent } from './built-in-pipes/built-in-pipes.component';
import { TDFComponent } from './tdf/tdf.component';
import { NgFor } from '@angular/common';
import { DirectiveNgForComponent } from './directive-ng-for/directive-ng-for.component';
import { DirectiveNgSwitchComponent } from './directive-ng-switch/directive-ng-switch.component';
import { ReactiveFormsComponent } from './reactive-forms/reactive-forms.component';
import { ProfileComponent } from './profile/profile.component';
import { CrudComponent } from './crud/crud.component';
import { AddUserComponent } from './add-user/add-user.component';
import { UpdateUserComponent } from './update-user/update-user.component';
import { ViewUserComponent } from './view-user/view-user.component';

export const routes: Routes = [
    //1st way of declaring empty path for default routes
    //{path:'',component:UserComponent},
    //2nd way with 3 parameters
    {path:'',redirectTo:'user',pathMatch:'full'},
    {path:'user', component:UserComponent},
    {path:'data-binding', component:DataBindingComponent},
    {path:'directives',component:DirectivesComponent},
    
    {path:'ng-for',component: DirectiveNgForComponent},
    {path:'ng-switch',component:DirectiveNgSwitchComponent},
    {path:'attribute-directive',component:AttributeDirectiveComponent},
    
    {path:'BuiltInPipes',component:BuiltInPipesComponent},
    {path:'TDF',component:TDFComponent},
    {path:'reactiveForms',component:ReactiveFormsComponent},
    {path:'profile',component:ProfileComponent},
    {path:'CRUD',component:CrudComponent},
    {path:'adduser',component:AddUserComponent},
    {path:'updateuser/:id',component:UpdateUserComponent},
    {path:'viewuser',component:ViewUserComponent},
    //wildcard routes
    {path:'**',component:PageNotFoundComponent}

 


];

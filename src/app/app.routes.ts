import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Home } from './Pages/home/home';
import { ServicesComponent } from './Pages/services/services';
import { CloudComponent } from './Pages/services/cloud/cloud';
import { CyberComponent } from './Pages/services/cyber/cyber';
import { DevopsComponent } from './Pages/services/devops/devops';
import { DataEngineeringComponent } from './Pages/services/data-engineering/data-engineering';
import { ContactComponent } from './Pages/contact/contact';
import { CareersComponent } from './Pages/careers/careers';

export const routes: Routes = [
    {path: '', redirectTo: 'home', pathMatch: 'full'},
    {path: 'home', component: Home },
    {path: 'services', component: ServicesComponent},
    {path: 'services/cloud', component: CloudComponent},
    {path: 'services/cyber', component: CyberComponent},
    {path: 'services/devops', component: DevopsComponent},
    {path: 'services/data-engineering', component: DataEngineeringComponent},
    {path: 'contact', component: ContactComponent},
    {path: 'careers', component: CareersComponent},
    {path: '**', redirectTo: 'home'},
];


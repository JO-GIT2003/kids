import { Routes } from '@angular/router';
import { SchoolComponent } from './school/school.component';
import { AboutComponent } from './about/about.component';

export const routes: Routes = [
    {path:'school',component:SchoolComponent},
    {path:'about',component:AboutComponent}

];

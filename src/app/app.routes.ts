import { Routes } from '@angular/router';
import { AdminAuth } from './admin-auth/admin-auth';
import { AdminDashboard } from './admin-dashboard/admin-dashboard';
import { DonatePage } from './donate-page/donate-page';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';

export const routes: Routes = [
    {path:'', redirectTo: 'home', pathMatch: 'full'},
    {path:'home',component:Home},
    {path:'about',component:About},
    {path:'contact',component:Contact},
    {path:'admin',component:AdminAuth},
    {path:'admin-dashboard',component:AdminDashboard},
    {path:'donate',component:DonatePage},
];

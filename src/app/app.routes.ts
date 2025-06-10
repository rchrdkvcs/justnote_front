import { Routes } from '@angular/router';
import { LoginComponent } from './auth/pages/login/login.component';
import { RegisterComponent } from './auth/pages/register/register.component';
import { authGuard } from './auth/guards/auth.guard';
import { IndexNoteComponent } from './notes/pages/index-note/index-note.component';
import { ShowNoteComponent } from './notes/pages/show-note/show-note.component';
import { LayoutComponent } from './core/components/layout/layout.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: '',
        redirectTo: 'notes',
        pathMatch: 'full',
      },
      {
        path: 'notes',
        component: IndexNoteComponent,
        canActivate: [authGuard],
      },
      {
        path: 'notes/:id',
        component: ShowNoteComponent,
        canActivate: [authGuard],
      },
    ],
  },

  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'register',
    component: RegisterComponent,
  },

  {
    path: '**',
    redirectTo: 'notes',
  },
];

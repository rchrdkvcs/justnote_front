import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from '../../../auth/services/auth.service';

@Component({
  selector: 'app-add-note-btn',
  imports: [],
  templateUrl: './add-note-btn.component.html',
})
export class AddNoteBtnComponent {
  constructor(
    private http: HttpClient,
    private router: Router,
    private authService: AuthService,
  ) {}

  addNote() {
    this.http
      .post('http://localhost:3333/notes', {
        title: 'New Note',
        content: '',
        userId: this.authService.currentUser?.id,
      })
      .subscribe((response: any) => {
        this.router.navigate(['/notes', response.note.id]);
      });
  }
}

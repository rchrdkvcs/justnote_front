import { Component, inject, output } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from '../../../auth/services/auth.service';
import Note from '../../../core/types/note_type';

@Component({
  selector: 'app-add-note-btn',
  imports: [],
  templateUrl: './add-note-btn.component.html',
})
export class AddNoteBtnComponent {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);

  noteCreated = output<{
    id: string;
    title: string;
    content: string;
    userId: string;
  }>();

  addNote() {
    this.http
      .post('http://localhost:3333/notes', {
        title: 'Nouvelle note',
        content: '',
        userId: this.authService.currentUser?.id,
      })
      .subscribe({
        next: (response: any) => {
          const note: Note = response.note;
          this.noteCreated.emit(note);
          this.router.navigate(['/notes', note.id]);
        },
        error: (error) => {
          console.error('Error creating note:', error);
        },
      });
  }
}

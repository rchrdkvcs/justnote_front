import { Component, inject, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { debounceTime, Subject } from 'rxjs';
import Note from '../../../core/types/note_type';

@Component({
  selector: 'app-show-note',
  imports: [FormsModule],
  templateUrl: './show-note.component.html',
})
export class ShowNoteComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly http = inject(HttpClient);

  note: Note | null = null;
  noteId: string | null = null;
  private saveSubject = new Subject<void>();

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      this.noteId = params.get('id');
      if (this.noteId) {
        this.getNote();
      }
    });

    this.saveSubject.pipe(debounceTime(1000)).subscribe(() => {
      this.saveNote();
    });
  }

  getNote() {
    return this.http
      .get(`http://localhost:3333/notes/${this.noteId}`)
      .subscribe((response) => {
        this.note = response as Note;
      });
  }

  onContentChange() {
    this.saveSubject.next();
  }

  saveNote() {
    if (!this.note) return;

    const noteId = this.router.url.split('/').pop();
    this.http
      .put(`http://localhost:3333/notes/${noteId}`, {
        title: this.note.title,
        content: this.note.content,
      })
      .subscribe({
        next: (response) => {
          console.log('Note saved successfully');
        },
        error: (error) => {
          console.error('Error saving note:', error);
        },
      });
  }

  deleteNote() {
    if (!this.noteId) return;

    this.http.delete(`http://localhost:3333/notes/${this.noteId}`).subscribe({
      next: () => {
        this.router.navigate(['/notes']);
      },
      error: (error) => {
        console.error('Error deleting note:', error);
      },
    });
  }
}

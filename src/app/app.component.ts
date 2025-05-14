import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AddNoteBtnComponent } from './notes/components/add-note-btn/add-note-btn.component';
import { SidebarComponent } from './notes/components/sidebar/sidebar.component';
import { HttpClient } from '@angular/common/http';
import { AuthService } from './auth/services/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SidebarComponent],
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  title = 'front';

  user: any;
  notes: any;

  constructor(
    private http: HttpClient,
    private authService: AuthService,
  ) {}

  ngOnInit() {
    this.user = this.authService.currentUser;
    this.getNotes();
  }

  getNotes() {
    return this.http
      .get('http://localhost:3333/notes', {
        params: {
          userId: this.user?.id,
        },
      })
      .subscribe((response) => {
        this.notes = response;
      });
  }

  handleMoveNote(moveData: { noteId: string; parentId: string | null }) {
    this.http
      .post(`http://localhost:3333/notes/move`, {
        noteId: moveData.noteId,
        parentNoteId: moveData.parentId,
      })
      .subscribe(() => {
        this.getNotes();
      });
  }
}

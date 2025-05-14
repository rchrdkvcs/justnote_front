import { Component, OnInit } from '@angular/core';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../../auth/services/auth.service';

@Component({
  selector: 'app-home',
  imports: [SidebarComponent],
  templateUrl: './index-note.component.html',
})
export class IndexNoteComponent implements OnInit {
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
        console.log(this.notes);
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

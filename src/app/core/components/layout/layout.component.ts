import { Component, inject, OnInit } from '@angular/core';
import { SidebarComponent } from '../../../notes/components/sidebar/sidebar.component';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../../auth/services/auth.service';
import { RouterLink, RouterOutlet } from '@angular/router';
import { LogoComponent } from '../logo/logo.component';
import User from '../../types/user_type';
import Note from '../../types/note_type';

@Component({
  selector: 'app-layout',
  imports: [SidebarComponent, RouterOutlet, LogoComponent, RouterLink],
  templateUrl: './layout.component.html',
})
export class LayoutComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly http = inject(HttpClient);

  user: User | null = null;
  notes: Note[] | null = null;

  ngOnInit() {
    this.user = this.authService.currentUser;
    this.getNotes();
  }

  getNotes() {
    return this.http
      .get('http://localhost:3333/notes', {
        params: {
          userId: this.user?.id || '',
        },
      })
      .subscribe((response) => {
        this.notes = response as unknown as Note[];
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

  handleLogout() {
    this.authService.logout();
  }
}

import { Component, OnInit } from '@angular/core';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../../auth/services/auth.service';
import { AddNoteBtnComponent } from '../../components/add-note-btn/add-note-btn.component';

@Component({
  selector: 'app-index-note',
  imports: [AddNoteBtnComponent],
  templateUrl: './index-note.component.html',
})
export class IndexNoteComponent {}

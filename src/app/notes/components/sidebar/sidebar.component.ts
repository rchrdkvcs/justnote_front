import { Component, input, output } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AddNoteBtnComponent } from '../add-note-btn/add-note-btn.component';
import Note from '../../../core/types/note_type';

@Component({
  selector: 'app-sidebar',
  imports: [AddNoteBtnComponent, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
})
export class SidebarComponent {
  notes = input.required<any[]>();
  moveNote = output<{ noteId: string; parentId: string | null }>();

  draggedNote: any = null;

  constructor(private router: Router) {}

  isNoteDetailPage(): boolean {
    return this.router.url.match(/^\/notes\/[^\/]+$/) !== null;
  }

  onNoteAdded(note: Partial<Note>): void {
    this.notes().push(note as Note);
  }

  onDragStart(note: any): void {
    this.draggedNote = note;
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
  }

  onDrop(event: DragEvent, targetNote: any): void {
    event.preventDefault();
    if (this.draggedNote && this.draggedNote.id !== targetNote.id) {
      if (this.isChildOf(targetNote, this.draggedNote.id)) {
        return;
      }

      this.moveNote.emit({
        noteId: this.draggedNote.id,
        parentId: targetNote.id,
      });
      this.draggedNote = null;
    }
  }

  onDropToRoot(event: DragEvent): void {
    event.preventDefault();
    if (this.draggedNote) {
      this.moveNote.emit({ noteId: this.draggedNote.id, parentId: null });
      this.draggedNote = null;
    }
  }

  isChildOf(note: any, id: string): boolean {
    if (!note.subNotes) return false;

    return note.subNotes.some(
      (subNote: any) => subNote.id === id || this.isChildOf(subNote, id),
    );
  }
}

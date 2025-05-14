import { Component, EventEmitter, Input, Output } from '@angular/core';
import { routes } from '../../../app.routes';
import { Router, RouterLink } from '@angular/router';
import { AddNoteBtnComponent } from '../add-note-btn/add-note-btn.component';

@Component({
  selector: 'app-sidebar',
  imports: [AddNoteBtnComponent, AddNoteBtnComponent, RouterLink],
  templateUrl: './sidebar.component.html',
})
export class SidebarComponent {
  @Input() notes: any;
  @Output() moveNote = new EventEmitter<{
    noteId: string;
    parentId: string | null;
  }>();

  draggedNote: any = null;

  constructor(private router: Router) {}

  isNoteDetailPage(): boolean {
    return this.router.url.match(/^\/notes\/[^\/]+$/) !== null;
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
      // Prevent dropping a note into its own child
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

  protected readonly routes = routes;
}

import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  imports: [],
  templateUrl: './sidebar.component.html',
})
export class SidebarComponent {
  @Input() notes: any;
  @Output() moveNote = new EventEmitter<{
    noteId: string;
    parentId: string | null;
  }>();

  draggedNote: any = null;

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
}

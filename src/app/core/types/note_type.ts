import User from './user_type';

export default interface Note {
  id: string;
  title: string;
  content: string;
  userId: string;
  user: User;
  parentNoteId: string | null;
  subNotes: Note[];
  createdAt: Date;
  updatedAt: Date | null;
}

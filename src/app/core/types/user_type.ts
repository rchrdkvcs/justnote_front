export default interface User {
  id: string;
  userName: string;
  email: string;
  password: string | null;
  authProvider: string;
  authProviderId: string | null;
  createdAt: Date;
  updatedAt: Date | null;
}

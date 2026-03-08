export interface User {
  id: string;
  email: string;
  name?: string;
  image?: string;
  role: 'admin' | 'viewer';
  createdAt: Date;
  updatedAt: Date;
}

export interface UserSession {
  id: string;
  email: string;
  name?: string;
  image?: string;
  role: User['role'];
}

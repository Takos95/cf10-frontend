import { inject, Service, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ICredentials, ILoggedInUser } from '../interfaces/user.interface';
import { environment } from '../../../environments/environment';

const API_URL_AUTH = `${environment.apiUrl}/api/auth`;

@Service()
export class UserService {
  http: HttpClient = inject(HttpClient);

  user = signal<ILoggedInUser | null>(null);

  loginUser(credentials: ICredentials) {
    return this.http.post<{ token: string; user: { username: string } }>(
      `${API_URL_AUTH}/login`,
      credentials,
    );
  }

  logoutUser() {
    this.user.set(null);
  }
}

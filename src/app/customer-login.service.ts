import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

interface AuthResponse {
  sessionToken?: unknown;
  expiresAtUtc?: unknown;
}

export type LoginFailure = 'invalid-credentials' | 'network' | 'configuration' | 'unexpected';

export interface LoginResult {
  success: boolean;
  failure?: LoginFailure;
}

const AUTH_ENDPOINT = 'https://integration-test.getkooshi.com/v1/mock/auth/login';

/** Controls the independent customer-login modal without coupling it to the widget. */
@Injectable({ providedIn: 'root' })
export class CustomerLoginService {
  private readonly document = inject(DOCUMENT);
  readonly isOpen = signal(false);
  readonly isAuthenticated = signal(false);
  readonly sessionExpiresAtUtc = signal<string | null>(null);
  private sessionToken: string | null = null;
  private expiryTimer?: ReturnType<typeof setTimeout>;

  open(): void {
    this.isOpen.set(true);
  }

  close(): void {
    this.isOpen.set(false);
  }

  async login(username: string, password: string): Promise<LoginResult> {
    const apiKey = this.document.querySelector<HTMLMetaElement>('meta[name="demo-auth-api-key"]')?.content.trim();
    if (!apiKey) return { success: false, failure: 'configuration' };

    let response: Response;
    try {
      response = await fetch(AUTH_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Demo-Api-Key': apiKey },
        body: JSON.stringify({ username, password })
      });
    } catch {
      return { success: false, failure: 'network' };
    }

    if (response.status === 401 || response.status === 403) {
      return { success: false, failure: 'invalid-credentials' };
    }
    if (!response.ok) return { success: false, failure: 'unexpected' };

    let data: AuthResponse;
    try {
      data = await response.json() as AuthResponse;
    } catch {
      return { success: false, failure: 'unexpected' };
    }

    if (typeof data.sessionToken !== 'string' || !data.sessionToken || typeof data.expiresAtUtc !== 'string') {
      return { success: false, failure: 'unexpected' };
    }

    const expiryMs = Date.parse(data.expiresAtUtc);
    if (Number.isNaN(expiryMs) || expiryMs <= Date.now()) {
      this.logout();
      return { success: false, failure: 'unexpected' };
    }

    this.startSession(data.sessionToken, data.expiresAtUtc, expiryMs);
    return { success: true };
  }

  logout(): void {
    if (this.expiryTimer) clearTimeout(this.expiryTimer);
    this.expiryTimer = undefined;
    this.sessionToken = null;
    this.sessionExpiresAtUtc.set(null);
    this.isAuthenticated.set(false);
    this.close();
  }

  private startSession(sessionToken: string, expiresAtUtc: string, expiryMs: number): void {
    this.logout();
    this.sessionToken = sessionToken;
    this.sessionExpiresAtUtc.set(expiresAtUtc);
    this.isAuthenticated.set(true);
    this.expiryTimer = setTimeout(() => this.logout(), Math.max(0, expiryMs - Date.now()));
  }
}

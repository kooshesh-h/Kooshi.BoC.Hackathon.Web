import { NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CustomerLoginService } from './customer-login.service';

@Component({
  selector: 'app-customer-login-modal',
  imports: [NgIf],
  template: `
    <div *ngIf="login.isOpen()" class="login-overlay" role="presentation" (click)="closeFromBackdrop($event)">
      <section class="login-modal" role="dialog" aria-modal="true" aria-labelledby="customer-login-title">
        <button class="login-close-icon" type="button" aria-label="Close login" [disabled]="loading" (click)="close()">×</button>
        <p class="eyebrow">ONLINE SERVICES</p>
        <h2 id="customer-login-title">Log in securely</h2>
        <p class="login-intro">Enter your details to access your account.</p>

        <form (submit)="submit($event)" novalidate>
          <label for="login-username">Username</label>
          <input id="login-username" type="text" autocomplete="username" [value]="username" (input)="username = readValue($event)" [attr.aria-invalid]="showUsernameError" />
          <p *ngIf="showUsernameError" class="field-error">Enter your username.</p>

          <label for="login-password">Password</label>
          <input id="login-password" type="password" autocomplete="current-password" [value]="password" (input)="password = readValue($event)" [attr.aria-invalid]="showPasswordError" />
          <p *ngIf="showPasswordError" class="field-error">Enter your password.</p>

          <p *ngIf="error" class="login-error" role="alert">{{ error }}</p>
          <div class="login-actions">
            <button class="login-submit" type="submit" [disabled]="loading">{{ loading ? 'Checking details…' : 'Login' }}</button>
            <button class="login-cancel" type="button" [disabled]="loading" (click)="close()">Close</button>
          </div>
        </form>
      </section>
    </div>
  `
})
export class CustomerLoginModalComponent {
  readonly login = inject(CustomerLoginService);
  username = '';
  password = '';
  submitted = false;
  loading = false;
  error = '';

  get showUsernameError(): boolean { return this.submitted && !this.username.trim(); }
  get showPasswordError(): boolean { return this.submitted && !this.password; }

  async submit(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    this.error = '';
    this.submitted = true;
    if (this.showUsernameError || this.showPasswordError) return;

    this.loading = true;
    let result;
    try {
      result = await this.login.login(this.username.trim(), this.password);
    } catch {
      result = { success: false, failure: 'unexpected' as const };
    } finally {
      this.loading = false;
      this.password = '';
    }
    if (result.success) {
      this.username = '';
      this.submitted = false;
      this.login.close();
      return;
    }
    this.error = this.errorMessage(result.failure);
  }

  readValue(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  close(): void {
    this.loading = false;
    this.error = '';
    this.submitted = false;
    this.login.close();
  }

  closeFromBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget && !this.loading) this.close();
  }

  private errorMessage(failure: string | undefined): string {
    switch (failure) {
      case 'invalid-credentials': return 'The username or password is incorrect.';
      case 'configuration': return 'Login is not configured for this demo.';
      case 'network': return 'We could not reach the login service. Please try again.';
      default: return 'Login could not be completed. Please try again later.';
    }
  }
}

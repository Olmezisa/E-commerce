import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="page">

      <!-- ← Back — thin-bordered top nav bar, reference exact -->
      <div class="top-bar">
        <a routerLink="/welcome" class="back-link">&#8592; Back</a>
      </div>

      <!-- Content area — left-aligned in a centered column, matching reference -->
      <div class="content-col">

        <!-- Page heading — left aligned, no logo badge here -->
        <div class="heading-block">
          <h1 class="page-title">Create Account</h1>
          <p class="page-sub">Join YKS Coaching to start your preparation journey</p>
        </div>

        <!-- Form — no card wrapper, matching the reference which is plain white -->
        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">

          <!-- Username -->
          <div class="field">
            <label class="lbl">Username <span class="ast">*</span></label>
            <input
              type="text"
              formControlName="username"
              class="inp"
              placeholder="Choose a username"
              [class.inp--err]="f['username'].touched && f['username'].invalid"
            >
            <span class="hint" *ngIf="f['username'].touched && f['username'].invalid">Username is required</span>
          </div>

          <!-- Email -->
          <div class="field">
            <label class="lbl">Email <span class="ast">*</span></label>
            <input
              type="email"
              formControlName="email"
              class="inp"
              placeholder="your.email@example.com"
              [class.inp--err]="f['email'].touched && f['email'].invalid"
            >
            <span class="hint" *ngIf="f['email'].touched && f['email'].invalid">Please enter a valid email address</span>
          </div>

          <!-- Password -->
          <div class="field">
            <label class="lbl">Password <span class="ast">*</span></label>
            <input
              type="password"
              formControlName="password"
              class="inp"
              placeholder="At least 6 characters"
              [class.inp--err]="f['password'].touched && f['password'].invalid"
            >
            <span class="hint" *ngIf="f['password'].touched && f['password'].invalid">Minimum 6 characters required</span>
          </div>

          <!-- Confirm Password -->
          <div class="field">
            <label class="lbl">Confirm Password <span class="ast">*</span></label>
            <input
              type="password"
              formControlName="confirmPassword"
              class="inp"
              placeholder="Re-enter your password"
              [class.inp--err]="f['confirmPassword'].touched && registerForm.hasError('passwordMismatch')"
            >
            <span class="hint" *ngIf="f['confirmPassword'].touched && registerForm.hasError('passwordMismatch')">Passwords do not match</span>
          </div>

          <!-- Terms checkbox -->
          <div class="terms-row">
            <label class="terms-label">
              <input type="checkbox" formControlName="terms" class="chk">
              <span class="terms-txt">I agree to the <span class="accent">Terms of Service</span> and <span class="accent">Privacy Policy</span></span>
            </label>
            <span class="hint" *ngIf="f['terms'].touched && f['terms'].invalid">You must accept the terms</span>
          </div>

          <!-- Submit -->
          <button type="submit" class="submit-btn" [disabled]="registerForm.invalid || isSubmitting">
            {{ isSubmitting ? 'Creating Account...' : 'Create Account' }}
          </button>

        </form>

        <!-- Already have account -->
        <p class="foot-text">Already have an account? <a routerLink="/login" class="accent-link">Login</a></p>

      </div>
    </div>
  `,
  styles: [`
    /* ── PAGE LAYOUT ─────────────────────────────────── */
    /* Reference: pure white background, no card wrapping the form */
    .page {
      min-height: 100vh;
      background: #ffffff;
      display: flex;
      flex-direction: column;
    }

    /* ── TOP BAR ─────────────────────────────────────── */
    /* Reference: thin bottom border, "← Back" text left-aligned */
    .top-bar {
      padding: 14px 24px;
      border-bottom: 1px solid #f1f5f9;
      background: #fff;
    }
    .back-link {
      font-size: 14px;
      font-weight: 600;
      color: #374151;
      text-decoration: none;
    }
    .back-link:hover { color: #7c3aed; }

    /* ── CONTENT COLUMN ──────────────────────────────── */
    /* Reference: centered column, ~500px wide, left-aligned text */
    .content-col {
      width: 100%;
      max-width: 500px;
      margin: 0 auto;
      padding: 36px 24px 60px;
    }

    /* ── HEADING BLOCK ───────────────────────────────── */
    .heading-block {
      margin-bottom: 28px;
    }
    .page-title {
      font-size: 24px;
      font-weight: 800;
      color: #111827;
      margin: 0 0 6px;
      letter-spacing: -0.02em;
    }
    .page-sub {
      font-size: 14px;
      color: #6b7280;
      margin: 0;
    }

    /* ── FORM FIELDS ─────────────────────────────────── */
    .field {
      margin-bottom: 18px;
      display: flex;
      flex-direction: column;
    }
    .lbl {
      font-size: 12px;
      font-weight: 700;
      color: #374151;
      margin-bottom: 6px;
      letter-spacing: 0.01em;
    }
    .ast { color: #ef4444; }

    /* Reference inputs: simple thin border, no icon, 44px height, 8px radius */
    .inp {
      width: 100%;
      box-sizing: border-box;
      height: 44px;
      padding: 0 12px;
      border: 1px solid #d1d5db;
      border-radius: 8px;
      font-size: 14px;
      color: #111827;
      background: #fff;
      outline: none;
      transition: border-color 120ms, box-shadow 120ms;
    }
    .inp::placeholder { color: #9ca3af; }
    .inp:focus {
      border-color: #7c3aed;
      box-shadow: 0 0 0 3px rgba(124,58,237,0.12);
    }
    .inp--err { border-color: #ef4444 !important; }

    .hint {
      font-size: 11px;
      color: #ef4444;
      margin-top: 4px;
    }

    /* ── TERMS ROW ───────────────────────────────────── */
    /* Reference: small checkbox, inline text, left-aligned */
    .terms-row {
      margin-bottom: 22px;
      display: flex;
      flex-direction: column;
    }
    .terms-label {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      cursor: pointer;
    }
    .chk {
      width: 16px;
      height: 16px;
      margin-top: 1px;
      flex-shrink: 0;
      accent-color: #7c3aed;
      cursor: pointer;
    }
    .terms-txt {
      font-size: 13px;
      color: #374151;
      font-weight: 500;
      line-height: 1.4;
    }
    .accent {
      color: #7c3aed;
      font-weight: 600;
    }

    /* ── SUBMIT BUTTON ────────────────────────────────── */
    /* Reference: full-width, pill-shaped, solid purple, same style as login */
    .submit-btn {
      display: block;
      width: 100%;
      height: 46px;
      background: #7c3aed;
      color: #fff;
      font-size: 15px;
      font-weight: 700;
      border: none;
      border-radius: 9999px;
      cursor: pointer;
      letter-spacing: 0.01em;
      transition: background 120ms;
      box-shadow: 0 1px 4px rgba(124,58,237,0.2);
    }
    .submit-btn:hover:not(:disabled) { background: #6d28d9; }
    .submit-btn:disabled { opacity: 0.55; cursor: not-allowed; }

    /* ── FOOT TEXT ───────────────────────────────────── */
    .foot-text {
      text-align: center;
      font-size: 13px;
      color: #6b7280;
      margin: 16px 0 0;
    }
    .accent-link {
      color: #7c3aed;
      font-weight: 700;
      text-decoration: none;
    }
    .accent-link:hover { text-decoration: underline; }

    /* ── RESPONSIVE ──────────────────────────────────── */
    @media (max-width: 480px) {
      .content-col { padding: 28px 18px 48px; }
      .page-title { font-size: 20px; }
    }
  `]
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  isSubmitting = false;

  registerForm: FormGroup = this.fb.group({
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', Validators.required],
    terms: [false, Validators.requiredTrue]
  }, { validators: this.passwordMatchValidator });

  get f() { return this.registerForm.controls; }

  passwordMatchValidator(g: FormGroup) {
    return g.get('password')?.value === g.get('confirmPassword')?.value
      ? null : { passwordMismatch: true };
  }

  onSubmit() {
    if (this.registerForm.valid) {
      this.isSubmitting = true;
      const { email } = this.registerForm.value;
      setTimeout(() => {
        this.authService.login(email, 'Student');
        this.router.navigate(['/dashboard']);
      }, 700);
    }
  }
}

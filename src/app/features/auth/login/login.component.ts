import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/auth/auth.service';
import { Role } from '../../../shared/models/user.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="page">

      <!-- ← Geri — top-left, full-width bar, matching reference -->
      <div class="top-bar">
        <a routerLink="/welcome" class="geri-link">&#8592; Geri</a>
      </div>

      <!-- Vertically centered column -->
      <div class="center-col">

        <!-- Logo + heading block -->
        <div class="heading-block">
          <div class="logo-pill">YKS</div>
          <h1 class="main-title">Tekrar Hoş Geldin! 👋</h1>
          <p class="main-sub">Hazırlığına devam et</p>
        </div>

        <!-- Form card -->
        <div class="form-card">

          <div class="err-box" *ngIf="errorMsg">{{ errorMsg }}</div>

          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">

            <!-- E-posta -->
            <div class="field">
              <label class="lbl">E-posta <span class="ast">*</span></label>
              <div class="inp-wrap">
                <span class="ico">✉</span>
                <input
                  type="email"
                  formControlName="email"
                  class="inp"
                  placeholder="ornek@email.com"
                  [class.inp--err]="f['email'].touched && f['email'].invalid"
                >
              </div>
              <span class="hint" *ngIf="f['email'].touched && f['email'].invalid">
                Geçerli bir e-posta adresi girin
              </span>
            </div>

            <!-- Şifre -->
            <div class="field">
              <label class="lbl">Şifre <span class="ast">*</span></label>
              <div class="inp-wrap">
                <span class="ico">🔒</span>
                <input
                  type="password"
                  formControlName="password"
                  class="inp"
                  placeholder="Şifrenizi girin"
                  [class.inp--err]="f['password'].touched && f['password'].invalid"
                >
              </div>
              <span class="hint" *ngIf="f['password'].touched && f['password'].invalid">
                Şifre zorunludur
              </span>
            </div>

            <!-- Forgot -->
            <div class="forgot-row">
              <a href="#" class="forgot-a">Şifremi mi unuttun?</a>
            </div>

            <!-- Submit -->
            <button type="submit" class="submit-btn" [disabled]="loginForm.invalid || isSubmitting">
              {{ isSubmitting ? 'Giriş Yapılıyor...' : 'Giriş Yap' }}
            </button>

          </form>

          <!-- Footer link -->
          <p class="card-foot">Hesabın yok mu? <a routerLink="/register" class="accent-link">Hesap Oluştur</a></p>

        </div>

        <!-- Demo box -->
        <div class="demo-box" [formGroup]="loginForm">
          <div class="demo-row">
            <span>⚙️</span>
            <strong class="demo-lbl">DEMO BİLGİLERİ:</strong>
          </div>
          <select formControlName="role" class="demo-sel">
            <option value="Student">Student (Varsayılan)</option>
            <option value="Moderator">Moderator</option>
            <option value="Admin">Admin</option>
          </select>
          <p class="demo-p">Herhangi bir e-posta/şifre kullanarak giriş yapabilirsiniz.</p>
          <p class="demo-p">Hata için şifreye <strong>wrongpass</strong> yazın.</p>
        </div>

      </div>
    </div>
  `,
  styles: [`
    /* ── LAYOUT ─────────────────────────────────────── */
    .page {
      min-height: 100vh;
      background: #f5f6fa;
      display: flex;
      flex-direction: column;
    }

    /* top bar matches reference: left-aligned text, tight padding */
    .top-bar {
      padding: 14px 24px;
      background: #f5f6fa;
    }
    .geri-link {
      font-size: 14px;
      font-weight: 600;
      color: #1a1a2e;
      text-decoration: none;
      letter-spacing: 0.01em;
    }
    .geri-link:hover { color: #7c3aed; }

    /* centered column — matches ~380-400px card width in reference */
    .center-col {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 32px 16px 48px;
      gap: 20px;
    }

    /* ── HEADING BLOCK ──────────────────────────────── */
    .heading-block {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      text-align: center;
    }

    /* YKS pill — reference shows ~48x48 purple rounded square */
    .logo-pill {
      width: 56px;
      height: 56px;
      background: #7c3aed;
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-weight: 900;
      font-size: 16px;
      letter-spacing: 0.05em;
      margin-bottom: 4px;
    }

    .main-title {
      margin: 0;
      font-size: 26px;
      font-weight: 800;
      color: #111827;
      letter-spacing: -0.02em;
    }
    .main-sub {
      margin: 0;
      font-size: 14px;
      color: #6b7280;
      font-weight: 400;
    }

    /* ── FORM CARD ──────────────────────────────────── */
    .form-card {
      width: 100%;
      max-width: 390px;
      background: #ffffff;
      border: 1px solid #e5e7eb;
      border-radius: 16px;
      padding: 28px 28px 24px;
      box-shadow: 0 2px 12px 0 rgba(0,0,0,0.06);
    }

    /* ── FIELDS ─────────────────────────────────────── */
    .field {
      margin-bottom: 16px;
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

    .inp-wrap {
      position: relative;
    }
    /* inline svg-style icon using text — renders sharp */
    .ico {
      position: absolute;
      left: 12px;
      top: 50%;
      transform: translateY(-50%);
      font-size: 14px;
      line-height: 1;
      pointer-events: none;
      color: #9ca3af;
    }

    .inp {
      width: 100%;
      box-sizing: border-box;
      height: 44px;
      padding: 0 12px 0 36px;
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
    .inp--err:focus { box-shadow: 0 0 0 3px rgba(239,68,68,0.12) !important; }

    .hint {
      font-size: 11px;
      color: #ef4444;
      margin-top: 4px;
    }

    /* ── FORGOT ─────────────────────────────────────── */
    .forgot-row {
      text-align: right;
      margin-bottom: 20px;
    }
    .forgot-a {
      font-size: 13px;
      font-weight: 600;
      color: #7c3aed;
      text-decoration: none;
    }
    .forgot-a:hover { text-decoration: underline; }

    /* ── SUBMIT BUTTON ──────────────────────────────── */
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
      transition: background 120ms, box-shadow 120ms;
      box-shadow: 0 1px 4px rgba(124,58,237,0.2);
    }
    .submit-btn:hover:not(:disabled) { background: #6d28d9; }
    .submit-btn:disabled { opacity: 0.55; cursor: not-allowed; }

    /* ── CARD FOOTER ────────────────────────────────── */
    .card-foot {
      text-align: center;
      font-size: 13px;
      color: #6b7280;
      margin: 18px 0 0;
    }
    .accent-link {
      color: #7c3aed;
      font-weight: 700;
      text-decoration: none;
    }
    .accent-link:hover { text-decoration: underline; }

    /* ── DEMO BOX ───────────────────────────────────── */
    .demo-box {
      width: 100%;
      max-width: 390px;
      background: #eff6ff;
      border: 1px solid #bfdbfe;
      border-radius: 12px;
      padding: 14px 16px;
    }
    .demo-row {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 8px;
    }
    .demo-lbl {
      font-size: 12px;
      color: #1d4ed8;
      letter-spacing: 0.04em;
    }
    .demo-sel {
      width: 100%;
      height: 34px;
      padding: 0 8px;
      border: 1px solid #bfdbfe;
      border-radius: 6px;
      background: #fff;
      font-size: 13px;
      color: #1d4ed8;
      font-weight: 600;
      margin-bottom: 8px;
      outline: none;
    }
    .demo-p {
      font-size: 12px;
      color: #475569;
      margin: 0 0 3px;
      line-height: 1.4;
    }

    /* ── ERROR BANNER ───────────────────────────────── */
    .err-box {
      background: #fef2f2;
      border: 1px solid #fecaca;
      color: #b91c1c;
      font-size: 13px;
      font-weight: 600;
      padding: 10px 14px;
      border-radius: 8px;
      margin-bottom: 16px;
    }

    /* ── RESPONSIVE ─────────────────────────────────── */
    @media (max-width: 480px) {
      .form-card { padding: 22px 18px 20px; }
      .main-title { font-size: 22px; }
    }
  `]
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  errorMsg = '';
  isSubmitting = false;

  loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    role: ['Student' as Role, Validators.required]
  });

  get f() { return this.loginForm.controls; }

  onSubmit() {
    if (this.loginForm.valid) {
      this.isSubmitting = true;
      this.errorMsg = '';
      const { email, password, role } = this.loginForm.value;
      setTimeout(() => {
        if (password === 'wrongpass') {
          this.errorMsg = 'E-posta veya şifre hatalı.';
          this.isSubmitting = false;
          return;
        }
        this.authService.login(email, role);
        this.router.navigate(['/dashboard']);
      }, 700);
    }
  }
}

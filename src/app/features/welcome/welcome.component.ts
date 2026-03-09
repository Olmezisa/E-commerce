import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div class="page">

      <!-- ── Hero ─────────────────────────────────────────── -->
      <main class="hero">

        <!-- App icon -->
        <div class="app-icon-wrap">
          <div class="app-icon">
            <!-- Book / open-book SVG matching purple rounded square from reference -->
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path d="M5 6C5 4.9 5.9 4 7 4H15V24H7C5.9 24 5 23.1 5 22V6Z" fill="white" opacity="0.9"/>
              <path d="M17 4H25C26.1 4 27 4.9 27 6V22C27 23.1 26.1 24 25 24H17V4Z" fill="white"/>
              <rect x="15" y="4" width="2" height="20" fill="white" opacity="0.4"/>
            </svg>
          </div>
          <div class="notif-dot">📙</div>
        </div>

        <!-- Heading — two-tone title matching reference -->
        <h1 class="hero-title">
          <span class="purple-text">YKS Coaching'e</span>
          <span class="teal-text"> Hoş Geldin</span>
        </h1>

        <!-- Subtitle -->
        <p class="hero-sub">
          Çalışma seanslarını takip et, deneme sınavlarını analiz et<br>
          ve veri odaklı içgörülerle başarıya ulaş.
        </p>

        <!-- 2x2 Feature Grid -->
        <div class="feature-grid">

          <div class="feat-card">
            <div class="feat-icon feat-icon--blue">🎯</div>
            <div class="feat-body">
              <h3 class="feat-title">Hedef Odaklı</h3>
              <p class="feat-desc">Kişisel yol haritanı oluştur ve hedeflerine adım adım ulaş</p>
            </div>
          </div>

          <div class="feat-card">
            <div class="feat-icon feat-icon--green">📈</div>
            <div class="feat-body">
              <h3 class="feat-title">Detaylı Analiz</h3>
              <p class="feat-desc">Performansını takip et ve güçlü-zayıf yönlerini keşfet</p>
            </div>
          </div>

          <div class="feat-card">
            <div class="feat-icon feat-icon--yellow">⚡</div>
            <div class="feat-body">
              <h3 class="feat-title">Oyunlaştırma</h3>
              <p class="feat-desc">XP kazan, streak'ini koru ve liderlik tablosunda yüksel</p>
            </div>
          </div>

          <div class="feat-card">
            <div class="feat-icon feat-icon--purple">🤝</div>
            <div class="feat-body">
              <h3 class="feat-title">Topluluk</h3>
              <p class="feat-desc">Arkadaşlarınla yarış ve birbirinize destek ol</p>
            </div>
          </div>

        </div>

        <!-- CTA Buttons -->
        <div class="cta-stack">
          <a routerLink="/register" class="btn-primary">Hesap Oluştur</a>
          <a routerLink="/login" class="btn-secondary">Giriş Yap</a>
        </div>

      </main>

      <!-- ── Footer ────────────────────────────────────────── -->
      <footer class="page-footer">
        <p>© 2026 YKS Coaching Platform</p>
        <p>Başarıya giden yolda seninleyiz</p>
      </footer>

    </div>
  `,
  styles: [`
    /* ── PAGE ────────────────────────────────────────────── */
    .page {
      min-height: 100vh;
      background: #f8f9fc;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    /* ── HERO ────────────────────────────────────────────── */
    /* All content centered, generous vertical breathing room */
    .hero {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 52px 24px 40px;
      width: 100%;
      max-width: 660px;
    }

    /* ── APP ICON ────────────────────────────────────────── */
    .app-icon-wrap {
      position: relative;
      margin-bottom: 24px;
    }
    /* Purple rounded square ~70px matching reference */
    .app-icon {
      width: 72px;
      height: 72px;
      background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 60%, #6d28d9 100%);
      border-radius: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 8px 24px rgba(124, 58, 237, 0.25);
    }
    /* Orange notification badge on top-right of icon */
    .notif-dot {
      position: absolute;
      top: -6px;
      right: -8px;
      font-size: 18px;
      line-height: 1;
    }

    /* ── HEADING ─────────────────────────────────────────── */
    /* Two-tone: "YKS Coaching'e" purple, "Hoş Geldin" teal-blue */
    .hero-title {
      margin: 0 0 14px;
      font-size: 32px;
      font-weight: 800;
      text-align: center;
      line-height: 1.2;
      letter-spacing: -0.02em;
    }
    .purple-text { color: #7c3aed; }
    .teal-text   { color: #0891b2; }

    /* ── SUBTITLE ────────────────────────────────────────── */
    .hero-sub {
      margin: 0 0 36px;
      font-size: 14px;
      color: #6b7280;
      text-align: center;
      line-height: 1.65;
      max-width: 420px;
    }

    /* ── FEATURE GRID ────────────────────────────────────── */
    /* 2×2 grid, ~270px cards matching reference proportions */
    .feature-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      width: 100%;
      max-width: 580px;
      margin-bottom: 32px;
    }

    .feat-card {
      background: #ffffff;
      border: 1px solid #e5e7eb;
      border-radius: 12px;
      padding: 16px;
      display: flex;
      align-items: flex-start;
      gap: 12px;
      box-shadow: 0 1px 4px rgba(0,0,0,0.05);
    }

    /* Small circular icon area on the left, matching reference */
    .feat-icon {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
    }
    .feat-icon--blue   { background: #eff6ff; }
    .feat-icon--green  { background: #f0fdf4; }
    .feat-icon--yellow { background: #fffbeb; }
    .feat-icon--purple { background: #faf5ff; }

    .feat-body { flex: 1; }
    .feat-title {
      font-size: 13px;
      font-weight: 700;
      color: #111827;
      margin: 0 0 4px;
    }
    .feat-desc {
      font-size: 11.5px;
      color: #6b7280;
      margin: 0;
      line-height: 1.5;
    }

    /* ── CTA BUTTONS ─────────────────────────────────────── */
    .cta-stack {
      width: 100%;
      max-width: 260px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
    }

    /* Primary — solid purple, pill, full width */
    .btn-primary {
      display: block;
      width: 100%;
      height: 46px;
      line-height: 46px;
      text-align: center;
      background: #7c3aed;
      color: #ffffff;
      font-size: 15px;
      font-weight: 700;
      border-radius: 9999px;
      text-decoration: none;
      letter-spacing: 0.01em;
      transition: background 120ms, box-shadow 120ms;
      box-shadow: 0 2px 8px rgba(124,58,237,0.25);
    }
    .btn-primary:hover { background: #6d28d9; }

    /* Secondary — light/transparent, pill, same width */
    .btn-secondary {
      display: block;
      width: 100%;
      height: 44px;
      line-height: 44px;
      text-align: center;
      background: transparent;
      color: #374151;
      font-size: 14px;
      font-weight: 600;
      border-radius: 9999px;
      text-decoration: none;
      border: 1.5px solid #d1d5db;
      transition: border-color 120ms, color 120ms;
    }
    .btn-secondary:hover { border-color: #7c3aed; color: #7c3aed; }

    /* ── FOOTER ──────────────────────────────────────────── */
    .page-footer {
      padding: 20px 0 28px;
      text-align: center;
    }
    .page-footer p {
      margin: 2px 0;
      font-size: 12px;
      color: #9ca3af;
    }

    /* ── RESPONSIVE ──────────────────────────────────────── */
    @media (max-width: 480px) {
      .hero { padding: 40px 18px 32px; }
      .hero-title { font-size: 24px; }
      .feature-grid { grid-template-columns: 1fr; }
      .cta-stack { max-width: 100%; }
    }
  `]
})
export class WelcomeComponent {}

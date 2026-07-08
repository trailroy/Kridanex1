import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  styles: [`
    .footer-cta {
      background: linear-gradient(135deg, var(--primary) 0%, #0a2060 100%);
      padding: var(--space-3xl) 0;
      text-align: center;
      position: relative;
      overflow: hidden;
    }

    .footer-cta::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image:
        radial-gradient(circle at 30% 70%, rgba(85, 224, 213, 0.1) 0%, transparent 50%);
      pointer-events: none;
    }

    .cta-content {
      position: relative;
      z-index: 1;
    }

    .cta-title {
      font-size: 36px;
      font-weight: 700;
      color: white;
      margin-bottom: var(--space-lg);
    }

    .cta-button {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      padding: 16px 32px;
      background: white;
      color: var(--primary);
      font-weight: 600;
      font-size: 16px;
      border-radius: var(--radius-pill);
      border: none;
      cursor: pointer;
      transition: all var(--transition-base);
    }

    .cta-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
    }

    .cta-button-icon {
      width: 28px;
      height: 28px;
      background: var(--accent);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--primary);
    }

    .cta-button-icon svg {
      width: 14px;
      height: 14px;
    }

    .footer-main {
      background: var(--footer-bg);
      padding: var(--space-3xl) 0 0;
      position: relative;
      overflow: hidden;
    }

    .watermark {
      position: absolute;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%);
      font-size: 180px;
      font-weight: 900;
      color: rgba(255, 255, 255, 0.02);
      letter-spacing: 0.2em;
      pointer-events: none;
      white-space: nowrap;
    }

    .footer-content {
      position: relative;
      z-index: 1;
    }

    .footer-top {
      display: flex;
      justify-content: center;
      gap: var(--space-2xl);
      margin-bottom: var(--space-2xl);
      flex-wrap: wrap;
    }

    .footer-link {
      font-size: 15px;
      font-weight: 500;
      color: rgba(255, 255, 255, 0.7);
      transition: color var(--transition-fast);
    }

    .footer-link:hover {
      color: white;
    }

    .footer-divider {
      border: none;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      margin: 0 0 var(--space-lg);
    }

    .footer-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: var(--space-lg);
      flex-wrap: wrap;
      gap: var(--space-md);
    }

    .footer-brand {
      display: flex;
      align-items: center;
      gap: var(--space-sm);
    }

    .footer-logo {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .footer-logo-icon {
      width: 36px;
      height: 36px;
      background: linear-gradient(135deg, var(--accent) 0%, var(--secondary) 100%);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 700;
      font-size: 16px;
    }

    .footer-logo-text {
      font-size: 18px;
      font-weight: 700;
      color: white;
      letter-spacing: -0.01em;
    }

    .footer-company {
      font-size: 13px;
      color: rgba(255, 255, 255, 0.5);
      margin-top: 4px;
    }

    .footer-social {
      display: flex;
      gap: var(--space-sm);
    }

    .social-icon {
      width: 36px;
      height: 36px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: rgba(255, 255, 255, 0.6);
      transition: all var(--transition-base);
    }

    .social-icon:hover {
      background: var(--accent);
      color: var(--primary);
      border-color: var(--accent);
    }

    .social-icon svg {
      width: 18px;
      height: 18px;
    }

    .footer-legal {
      display: flex;
      gap: var(--space-md);
      flex-wrap: wrap;
    }

    .legal-link {
      font-size: 13px;
      color: rgba(255, 255, 255, 0.5);
      transition: color var(--transition-fast);
    }

    .legal-link:hover {
      color: rgba(255, 255, 255, 0.8);
    }

    .footer-copyright {
      width: 100%;
      text-align: center;
      padding: var(--space-lg);
      border-top: 1px solid rgba(255, 255, 255, 0.05);
    }

    .copyright-text {
      font-size: 12px;
      color: rgba(255, 255, 255, 0.4);
    }

    @media (max-width: 1024px) {
      .watermark {
        font-size: 100px;
      }
    }

    @media (max-width: 768px) {
      .footer-cta {
        padding: var(--space-2xl) 0;
      }

      .cta-title {
        font-size: 28px;
        padding: 0 var(--space-sm);
      }

      .footer-top {
        gap: var(--space-lg);
      }

      .footer-bottom {
        flex-direction: column;
        text-align: center;
      }

      .footer-social {
        justify-content: center;
      }

      .footer-legal {
        justify-content: center;
      }

      .watermark {
        font-size: 60px;
        letter-spacing: 0.1em;
      }
    }
  `],
  template: `
    <div id="footer">
      <section class="footer-cta">
        <div class="container">
          <div class="cta-content">
            <h2 class="cta-title">Ready to transform volunteer management with KridaNex?</h2>
            <button class="cta-button">
              Let's Talk
              <span class="cta-button-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
            </button>
          </div>
        </div>
      </section>

      <footer class="footer-main" role="contentinfo">
        <div class="watermark">KRIDANEX</div>
        <div class="container">
          <div class="footer-content">
            <nav class="footer-top" aria-label="Footer navigation">
              <a href="#platform" class="footer-link">Product</a>
              <a href="#modules" class="footer-link">Modules</a>
              <a href="#lifecycle" class="footer-link">Solutions</a>
              <a href="#why-kridanex" class="footer-link">Impact</a>
              <a href="#footer" class="footer-link">Contact</a>
            </nav>

            <hr class="footer-divider">

            <div class="footer-bottom">
              <div class="footer-brand">
                <div class="footer-logo">
                  <div class="footer-logo-icon">K</div>
                  <div>
                    <div class="footer-logo-text">KridaNex</div>
                    <div class="footer-company">An Amnex Product</div>
                  </div>
                </div>
              </div>

              <div class="footer-social">
                <a href="#" class="social-icon" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/>
                    <rect x="2" y="9" width="4" height="12"/>
                    <circle cx="4" cy="4" r="2"/>
                  </svg>
                </a>
                <a href="#" class="social-icon" aria-label="Twitter">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.48-.22A7.72 7.72 0 0023 3z"/>
                  </svg>
                </a>
                <a href="#" class="social-icon" aria-label="YouTube">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.33z"/>
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
                  </svg>
                </a>
              </div>

              <nav class="footer-legal" aria-label="Legal">
                <a href="#" class="legal-link">Privacy Policy</a>
                <a href="#" class="legal-link">Terms of Service</a>
                <a href="#" class="legal-link">Cookie Policy</a>
              </nav>
            </div>

            <div class="footer-copyright">
              <p class="copyright-text">
                Copyright 2026 AMNEX INFOTECHNOLOGIES PRIVATE LIMITED. All Rights Reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  `
})
export class FooterComponent {}

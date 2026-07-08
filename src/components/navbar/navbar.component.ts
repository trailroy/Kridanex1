import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  styles: [`
    .navbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      background: rgba(255, 255, 255, 0.98);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--border);
      padding: 0 var(--space-lg);
      transition: all var(--transition-base);
    }

    .navbar-container {
      max-width: 1440px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
      height: 72px;
    }

    .navbar-brand {
      display: flex;
      align-items: center;
      gap: var(--space-sm);
      justify-self: start;
    }

    .logo-container {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .logo-icon {
      width: 40px;
      height: 40px;
      background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 700;
      font-size: 18px;
    }

    .logo-text {
      font-family: var(--font-heading);
      font-size: 22px;
      font-weight: 700;
      color: var(--primary);
      letter-spacing: -0.02em;
    }

    .brand-label {
      font-size: 11px;
      color: var(--text-muted);
      font-weight: 500;
      margin-top: 2px;
    }

    .navbar-links {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-xl);
      grid-column: 2;
    }

    .nav-link {
      font-size: 15px;
      font-weight: 500;
      padding: 8px 16px;
      color: var(--text-body);
      position: relative;
      transition: color var(--transition-fast);
    }

    .nav-link:hover {
      color: var(--primary);
    }

    .nav-link::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 16px;
      right: 16px;
      height: 2px;
      background: var(--accent);
      transform: scaleX(0);
      transition: transform var(--transition-base);
    }

    .nav-link:hover::after {
      transform: scaleX(1);
    }

    .navbar-cta {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 24px;
      background: var(--primary);
      color: white;
      font-weight: 600;
      border-radius: var(--radius-pill);
      border: none;
      cursor: pointer;
      transition: all var(--transition-base);
      font-size: 15px;
    }

    .navbar-right {
      display: flex;
      align-items: center;
      gap: var(--space-sm);
      justify-self: end;
    }

    .navbar-cta:hover {
      background: var(--secondary);
      transform: translateY(-1px);
      box-shadow: var(--shadow-md);
    }

    .cta-icon {
      width: 18px;
      height: 18px;
      background: var(--accent);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--primary);
      font-size: 12px;
    }

    .mobile-toggle {
      display: none;
      flex-direction: column;
      gap: 5px;
      padding: 8px;
      background: none;
      border: none;
      cursor: pointer;
    }

    .mobile-toggle span {
      width: 24px;
      height: 2px;
      background: var(--primary);
      border-radius: 2px;
      transition: all var(--transition-fast);
    }

    .mobile-menu {
      display: none;
      position: absolute;
      top: 72px;
      left: 0;
      right: 0;
      background: white;
      border-top: 1px solid var(--border);
      padding: var(--space-md);
      box-shadow: var(--shadow-lg);
    }

    .mobile-menu.active {
      display: block;
    }

    .mobile-menu .nav-link {
      display: block;
      padding: var(--space-sm);
      border-bottom: 1px solid var(--border);
    }

    .mobile-menu .nav-link:last-of-type {
      border-bottom: none;
    }

    @media (max-width: 1024px) {
      .navbar-container {
        display: flex;
        justify-content: space-between;
      }

      .navbar-links {
        display: none;
      }

      .mobile-toggle {
        display: flex;
      }

      .navbar-cta {
        padding: 10px 18px;
        font-size: 14px;
      }
    }

    @media (max-width: 768px) {
      .navbar-container {
        height: 64px;
      }

      .logo-text {
        font-size: 18px;
      }

      .brand-label {
        display: none;
      }
    }
  `],
  template: `
    <nav class="navbar" role="navigation" aria-label="Main navigation">
      <div class="navbar-container">
        <div class="navbar-brand">
          <a href="#" class="logo-container" aria-label="KridaNex Home">
            <div class="logo-icon">K</div>
            <div>
              <div class="logo-text">KridaNex</div>
              <div class="brand-label">An Amnex Product</div>
            </div>
          </a>
        </div>

        <div class="navbar-links">
          <a href="#platform" class="nav-link">Platform</a>
          <a href="#modules" class="nav-link">Modules</a>
          <a href="#lifecycle" class="nav-link">Solutions</a>
          <a href="#why-kridanex" class="nav-link">Impact</a>
          <a href="#footer" class="nav-link">Contact</a>
        </div>

        <div class="navbar-right">
          <button class="navbar-cta" aria-label="Book a demo">
          Book Demo
          <span class="cta-icon">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M4.5 2L8.5 6L4.5 10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
          </button>
        </div>

        <button class="mobile-toggle" (click)="toggleMenu()" [attr.aria-expanded]="menuOpen()" aria-label="Toggle menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <div class="mobile-menu" [class.active]="menuOpen()">
        <a href="#platform" class="nav-link">Platform</a>
        <a href="#modules" class="nav-link">Modules</a>
        <a href="#lifecycle" class="nav-link">Solutions</a>
        <a href="#why-kridanex" class="nav-link">Impact</a>
        <a href="#footer" class="nav-link">Contact</a>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  menuOpen = signal(false);

  toggleMenu() {
    this.menuOpen.update(v => !v);
  }
}

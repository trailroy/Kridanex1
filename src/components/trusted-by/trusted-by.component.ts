import { Component, signal, effect, afterNextRender } from '@angular/core';

@Component({
  selector: 'app-trusted-by',
  standalone: true,
  styles: [`
    .trusted-section {
      background: var(--bg-light);
      padding: var(--space-4xl) 0;
    }

    .section-header {
      text-align: center;
      margin-bottom: var(--space-2xl);
    }

    .section-title {
      font-size: var(--fs-section);
      color: var(--text-heading);
      margin-bottom: var(--space-sm);
    }

    .section-subtitle {
      font-size: 18px;
      color: var(--text-muted);
      max-width: 600px;
      margin: 0 auto;
    }

    .trust-logos {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: var(--space-xl);
      margin-bottom: var(--space-3xl);
      flex-wrap: wrap;
    }

    .trust-logo {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--space-xs);
      padding: var(--space-md) var(--space-lg);
      background: white;
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      min-width: 140px;
    }

    .logo-placeholder {
      width: 80px;
      height: 32px;
      background: linear-gradient(135deg, var(--border) 0%, #e5e7eb 100%);
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-muted);
      font-size: 10px;
      font-weight: 600;
    }

    .logo-label {
      font-size: 12px;
      color: var(--text-muted);
    }

    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: var(--space-lg);
    }

    .metric-card {
      background: white;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: var(--space-xl);
      text-align: center;
      transition: all var(--transition-base);
    }

    .metric-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-lg);
    }

    .metric-icon {
      width: 48px;
      height: 48px;
      margin: 0 auto var(--space-md);
      background: rgba(85, 224, 213, 0.1);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--accent);
    }

    .metric-number {
      font-size: 48px;
      font-weight: 800;
      color: var(--primary);
      line-height: 1;
      margin-bottom: var(--space-xs);
      font-family: var(--font-heading);
    }

    .metric-suffix {
      font-size: 28px;
      font-weight: 600;
    }

    .metric-label {
      font-size: 15px;
      color: var(--text-muted);
      font-weight: 500;
    }

    @media (max-width: 1024px) {
      .metrics-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 768px) {
      .trusted-section {
        padding: var(--space-2xl) 0;
      }

      .trust-logos {
        gap: var(--space-sm);
      }

      .trust-logo {
        min-width: 100px;
        padding: var(--space-sm);
      }

      .metrics-grid {
        grid-template-columns: 1fr;
        gap: var(--space-md);
      }

      .metric-card {
        padding: var(--space-lg);
      }

      .metric-number {
        font-size: 40px;
      }
    }
  `],
  template: `
    <section class="trusted-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Built for organizations managing volunteers at scale</h2>
          <p class="section-subtitle">Trusted by government bodies, sports federations, and enterprises across the globe</p>
        </div>

        <div class="trust-logos">
          <div class="trust-logo">
            <div class="logo-placeholder">GOV</div>
            <span class="logo-label">Government Bodies</span>
          </div>
          <div class="trust-logo">
            <div class="logo-placeholder">SPORT</div>
            <span class="logo-label">Sports Federations</span>
          </div>
          <div class="trust-logo">
            <div class="logo-placeholder">UNI</div>
            <span class="logo-label">Universities</span>
          </div>
          <div class="trust-logo">
            <div class="logo-placeholder">NGO</div>
            <span class="logo-label">NGOs</span>
          </div>
          <div class="trust-logo">
            <div class="logo-placeholder">CORP</div>
            <span class="logo-label">Enterprises</span>
          </div>
        </div>

        <div class="metrics-grid">
          <div class="metric-card">
            <div class="metric-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
              </svg>
            </div>
            <div class="metric-number">
              {{ volunteerCount() }}<span class="metric-suffix">K+</span>
            </div>
            <div class="metric-label">Volunteers Managed</div>
          </div>
          <div class="metric-card">
            <div class="metric-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
            </div>
            <div class="metric-number">
              {{ eventCount() }}<span class="metric-suffix">+</span>
            </div>
            <div class="metric-label">Events Supported</div>
          </div>
          <div class="metric-card">
            <div class="metric-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
              </svg>
            </div>
            <div class="metric-number">
              {{ onboardingSpeed() }}<span class="metric-suffix">%</span>
            </div>
            <div class="metric-label">Faster Volunteer Onboarding</div>
          </div>
          <div class="metric-card">
            <div class="metric-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <polygon points="10 8 16 12 10 16 10 8"/>
              </svg>
            </div>
            <div class="metric-number">
              Real-<span class="metric-suffix">time</span>
            </div>
            <div class="metric-label">Operational Visibility</div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class TrustedByComponent {
  volunteerCount = signal(0);
  eventCount = signal(0);
  onboardingSpeed = signal(0);

  private animationDuration = 2000;

  constructor() {
    afterNextRender(() => {
      this.animateCounter('volunteerCount', 50, this.animationDuration);
      this.animateCounter('eventCount', 500, this.animationDuration);
      this.animateCounter('onboardingSpeed', 80, this.animationDuration);
    });
  }

  private animateCounter(
    key: 'volunteerCount' | 'eventCount' | 'onboardingSpeed',
    target: number,
    duration: number
  ) {
    const startTime = performance.now();
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      this[key].set(Math.round(target * easeOut));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }
}

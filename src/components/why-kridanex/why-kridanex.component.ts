import { Component } from '@angular/core';

@Component({
  selector: 'app-why-kridanex',
  standalone: true,
  styles: [`
    .why-section {
      background: linear-gradient(135deg, var(--primary) 0%, #0a2060 100%);
      padding: var(--space-4xl) 0;
      position: relative;
      overflow: hidden;
    }

    .why-section::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image:
        radial-gradient(circle at 20% 80%, rgba(85, 224, 213, 0.08) 0%, transparent 50%),
        radial-gradient(circle at 80% 20%, rgba(47, 62, 158, 0.15) 0%, transparent 50%);
      pointer-events: none;
    }

    .why-container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--space-3xl);
      position: relative;
      z-index: 1;
    }

    .why-content {
      color: white;
    }

    .section-title {
      font-size: var(--fs-section);
      color: white;
      margin-bottom: var(--space-lg);
    }

    .section-subtitle {
      font-size: 18px;
      color: rgba(255, 255, 255, 0.7);
      margin-bottom: var(--space-xl);
      line-height: 1.6;
    }

    .benefits-list {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--space-md);
    }

    .benefit-item {
      display: flex;
      align-items: flex-start;
      gap: var(--space-sm);
    }

    .benefit-icon {
      width: 24px;
      height: 24px;
      background: var(--accent);
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 2px;
    }

    .benefit-icon svg {
      width: 14px;
      height: 14px;
      color: var(--primary);
    }

    .benefit-text {
      font-size: 15px;
      color: rgba(255, 255, 255, 0.85);
      line-height: 1.5;
    }

    .trust-panel {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: var(--radius-lg);
      padding: var(--space-xl);
    }

    .trust-title {
      font-size: 20px;
      font-weight: 700;
      color: white;
      margin-bottom: var(--space-lg);
      display: flex;
      align-items: center;
      gap: var(--space-sm);
    }

    .trust-title svg {
      width: 24px;
      height: 24px;
      color: var(--accent);
    }

    .trust-list {
      display: flex;
      flex-direction: column;
      gap: var(--space-md);
    }

    .trust-item {
      display: flex;
      align-items: center;
      gap: var(--space-sm);
      padding: var(--space-sm);
      background: rgba(255, 255, 255, 0.03);
      border-radius: var(--radius-md);
      border: 1px solid rgba(255, 255, 255, 0.05);
    }

    .trust-item-icon {
      width: 40px;
      height: 40px;
      background: rgba(85, 224, 213, 0.1);
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--accent);
    }

    .trust-item-icon svg {
      width: 20px;
      height: 20px;
    }

    .trust-item-content {
      flex: 1;
    }

    .trust-item-title {
      font-size: 15px;
      font-weight: 600;
      color: white;
      margin-bottom: 2px;
    }

    .trust-item-desc {
      font-size: 13px;
      color: rgba(255, 255, 255, 0.6);
    }

    @media (max-width: 1024px) {
      .why-container {
        grid-template-columns: 1fr;
        gap: var(--space-xl);
      }

      .benefits-list {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 768px) {
      .why-section {
        padding: var(--space-2xl) 0;
      }

      .section-title {
        font-size: var(--fs-section);
      }

      .trust-panel {
        padding: var(--space-lg);
      }

      .trust-item {
        flex-direction: column;
        text-align: center;
      }
    }
  `],
  template: `
    <section class="why-section" id="why-kridanex">
      <div class="container">
        <div class="why-container">
          <div class="why-content">
            <h2 class="section-title">Why organizations choose KridaNex</h2>
            <p class="section-subtitle">
              Designed for large-scale operations, KridaNex brings reliability, security, and real-time visibility
              to volunteer management workflows.
            </p>

            <div class="benefits-list">
              <div class="benefit-item">
                <div class="benefit-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <span class="benefit-text">Reduce manual volunteer coordination effort by 60%</span>
              </div>
              <div class="benefit-item">
                <div class="benefit-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <span class="benefit-text">Centralize volunteer data across all events</span>
              </div>
              <div class="benefit-item">
                <div class="benefit-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <span class="benefit-text">Improve volunteer onboarding speed by 80%</span>
              </div>
              <div class="benefit-item">
                <div class="benefit-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <span class="benefit-text">Enable real-time event visibility</span>
              </div>
              <div class="benefit-item">
                <div class="benefit-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <span class="benefit-text">Support large-scale multi-location events</span>
              </div>
              <div class="benefit-item">
                <div class="benefit-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <span class="benefit-text">Improve communication between teams</span>
              </div>
              <div class="benefit-item">
                <div class="benefit-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <span class="benefit-text">Track attendance and performance accurately</span>
              </div>
              <div class="benefit-item">
                <div class="benefit-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <span class="benefit-text">Make faster decisions with analytics</span>
              </div>
            </div>
          </div>

          <div class="trust-panel">
            <h3 class="trust-title">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              Enterprise-Grade Trust
            </h3>
            <div class="trust-list">
              <div class="trust-item">
                <div class="trust-item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0110 0v4"/>
                  </svg>
                </div>
                <div class="trust-item-content">
                  <div class="trust-item-title">Role-Based Permissions</div>
                  <div class="trust-item-desc">Granular access control for every user type</div>
                </div>
              </div>
              <div class="trust-item">
                <div class="trust-item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                    <line x1="16" y1="13" x2="8" y2="13"/>
                    <line x1="16" y1="17" x2="8" y2="17"/>
                  </svg>
                </div>
                <div class="trust-item-content">
                  <div class="trust-item-title">Audit Logs</div>
                  <div class="trust-item-desc">Complete trail of all system activities</div>
                </div>
              </div>
              <div class="trust-item">
                <div class="trust-item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    <path d="M9 12l2 2 4-4"/>
                  </svg>
                </div>
                <div class="trust-item-content">
                  <div class="trust-item-title">Secure Authentication</div>
                  <div class="trust-item-desc">Enterprise SSO and MFA support</div>
                </div>
              </div>
              <div class="trust-item">
                <div class="trust-item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
                  </svg>
                </div>
                <div class="trust-item-content">
                  <div class="trust-item-title">Data Privacy-Ready</div>
                  <div class="trust-item-desc">Compliant architecture for data protection</div>
                </div>
              </div>
              <div class="trust-item">
                <div class="trust-item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
                  </svg>
                </div>
                <div class="trust-item-content">
                  <div class="trust-item-title">GIGW 3.0 Friendly</div>
                  <div class="trust-item-desc">Guidelines for Indian Government Websites</div>
                </div>
              </div>
              <div class="trust-item">
                <div class="trust-item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                    <line x1="8" y1="21" x2="16" y2="21"/>
                    <line x1="12" y1="17" x2="12" y2="21"/>
                  </svg>
                </div>
                <div class="trust-item-content">
                  <div class="trust-item-title">Mobile-First Design</div>
                  <div class="trust-item-desc">Responsive experience across devices</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class WhyKridanexComponent {}

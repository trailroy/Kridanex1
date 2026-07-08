import { Component } from '@angular/core';

interface LifecycleStep {
  id: number;
  title: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-lifecycle',
  standalone: true,
  styles: [`
    .lifecycle-section {
      background: white;
      padding: var(--space-4xl) 0;
    }

    .section-header {
      text-align: center;
      margin-bottom: var(--space-3xl);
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

    .lifecycle-timeline {
      position: relative;
      max-width: 1200px;
      margin: 0 auto;
      padding: var(--space-lg);
    }

    .timeline-track {
      display: none;
      position: absolute;
      top: 40px;
      left: 40px;
      right: 40px;
      height: 3px;
      background: linear-gradient(90deg,
        var(--accent) 0%,
        var(--accent) 14%,
        var(--border) 14%,
        var(--border) 28%,
        var(--border) 28%,
        var(--border) 43%,
        var(--border) 43%,
        var(--border) 57%,
        var(--border) 57%,
        var(--border) 71%,
        var(--border) 71%,
        var(--border) 86%,
        var(--border) 86%,
        var(--border) 100%
      );
    }

    .lifecycle-steps {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: var(--space-md);
    }

    .lifecycle-step {
      text-align: center;
      position: relative;
    }

    .step-icon {
      width: 72px;
      height: 72px;
      margin: 0 auto var(--space-md);
      background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      position: relative;
      z-index: 2;
      transition: all var(--transition-base);
    }

    .lifecycle-step:hover .step-icon {
      transform: translateY(-4px);
      box-shadow: 0 8px 24px rgba(6, 22, 74, 0.2);
    }

    .step-number {
      position: absolute;
      top: -6px;
      right: -6px;
      width: 24px;
      height: 24px;
      background: var(--accent);
      color: var(--primary);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-weight: 700;
    }

    .step-icon svg {
      width: 28px;
      height: 28px;
    }

    .step-title {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-heading);
      margin-bottom: var(--space-xs);
    }

    .step-description {
      font-size: 13px;
      color: var(--text-muted);
      line-height: 1.5;
    }

    .step-arrow {
      display: none;
    }

    @media (max-width: 1200px) {
      .lifecycle-steps {
        grid-template-columns: repeat(4, 1fr);
      }
    }

    @media (max-width: 1024px) {
      .lifecycle-section {
        padding: var(--space-2xl) 0;
      }

      .lifecycle-steps {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    @media (max-width: 768px) {
      .lifecycle-timeline {
        padding: var(--space-sm);
      }

      .lifecycle-steps {
        grid-template-columns: 1fr;
        gap: 0;
        position: relative;
      }

      .lifecycle-steps::before {
        content: '';
        position: absolute;
        left: 36px;
        top: 36px;
        bottom: 36px;
        width: 3px;
        background: linear-gradient(180deg, var(--accent) 0%, var(--border) 100%);
      }

      .lifecycle-step {
        display: flex;
        align-items: flex-start;
        text-align: left;
        gap: var(--space-md);
        padding: var(--space-md) 0;
      }

      .step-icon {
        margin: 0;
        flex-shrink: 0;
        width: 72px;
        height: 72px;
      }

      .step-number {
        top: -6px;
        right: -6px;
      }

      .step-content {
        flex: 1;
        padding-top: var(--space-sm);
      }

      .step-title {
        font-size: 18px;
        margin-bottom: var(--space-xs);
      }

      .step-description {
        font-size: 14px;
      }
    }
  `],
  template: `
    <section class="lifecycle-section" id="lifecycle">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Manage the complete volunteer lifecycle</h2>
          <p class="section-subtitle">From recruitment to recognition, streamline every stage of volunteer engagement</p>
        </div>

        <div class="lifecycle-timeline">
          <div class="timeline-track"></div>
          <div class="lifecycle-steps">
            @for (step of lifecycleSteps; track step.id) {
              <div class="lifecycle-step">
                <div class="step-icon">
                  <span class="step-number">{{ step.id }}</span>
                  @if (step.id === 1) {
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/>
                      <circle cx="9" cy="7" r="4"/>
                      <line x1="19" y1="8" x2="19" y2="14"/>
                      <line x1="22" y1="11" x2="16" y2="11"/>
                    </svg>
                  }
                  @if (step.id === 2) {
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                      <polyline points="14 2 14 8 20 8"/>
                      <line x1="16" y1="13" x2="8" y2="13"/>
                      <line x1="16" y1="17" x2="8" y2="17"/>
                    </svg>
                  }
                  @if (step.id === 3) {
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                      <polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                  }
                  @if (step.id === 4) {
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/>
                      <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/>
                    </svg>
                  }
                  @if (step.id === 5) {
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect x="3" y="3" width="7" height="7"/>
                      <rect x="14" y="3" width="7" height="7"/>
                      <rect x="14" y="14" width="7" height="7"/>
                      <rect x="3" y="14" width="7" height="7"/>
                    </svg>
                  }
                  @if (step.id === 6) {
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
                    </svg>
                  }
                  @if (step.id === 7) {
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="8" r="7"/>
                      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
                    </svg>
                  }
                </div>
                <div class="step-content">
                  <h3 class="step-title">{{ step.title }}</h3>
                  <p class="step-description">{{ step.description }}</p>
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `
})
export class LifecycleComponent {
  lifecycleSteps: LifecycleStep[] = [
    {
      id: 1,
      title: 'Recruit',
      description: 'Launch event-specific volunteer campaigns and capture applications from multiple sources.',
      icon: 'recruit'
    },
    {
      id: 2,
      title: 'Apply',
      description: 'Enable volunteers to submit applications, preferences, documents, and availability.',
      icon: 'apply'
    },
    {
      id: 3,
      title: 'Verify',
      description: 'Screen applications, validate documents, and approve eligible volunteers.',
      icon: 'verify'
    },
    {
      id: 4,
      title: 'Train',
      description: 'Assign training modules, track completion, and prepare volunteers for event roles.',
      icon: 'train'
    },
    {
      id: 5,
      title: 'Assign',
      description: 'Map volunteers to venues, departments, shifts, and coordinators.',
      icon: 'assign'
    },
    {
      id: 6,
      title: 'Track',
      description: 'Monitor attendance, availability, task status, and on-ground activity.',
      icon: 'track'
    },
    {
      id: 7,
      title: 'Recognize',
      description: 'Generate certificates, feedback reports, and performance records.',
      icon: 'recognize'
    }
  ];
}

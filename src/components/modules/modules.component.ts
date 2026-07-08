import { Component } from '@angular/core';

interface Module {
  id: number;
  title: string;
  description: string;
  icon: string;
  isLarge?: boolean;
}

@Component({
  selector: 'app-modules',
  standalone: true,
  styles: [`
    .modules-section {
      background: var(--bg-light);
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
      max-width: 700px;
      margin: 0 auto;
    }

    .modules-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: var(--space-lg);
    }

    .module-card {
      background: white;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: var(--space-xl);
      transition: all var(--transition-base);
      display: flex;
      flex-direction: column;
    }

    .module-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-lg);
      border-color: var(--accent);
    }

    .module-card.large {
      grid-column: span 2;
      grid-row: span 2;
    }

    .module-icon {
      width: 48px;
      height: 48px;
      background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      margin-bottom: var(--space-md);
      transition: all var(--transition-base);
    }

    .module-card:hover .module-icon {
      background: linear-gradient(135deg, var(--accent) 0%, #3dd9cc 100%);
      color: var(--primary);
    }

    .module-icon svg {
      width: 24px;
      height: 24px;
    }

    .module-title {
      font-size: 18px;
      font-weight: 700;
      color: var(--text-heading);
      margin-bottom: var(--space-xs);
    }

    .module-description {
      font-size: 14px;
      color: var(--text-muted);
      line-height: 1.6;
    }

    .module-preview {
      margin-top: auto;
      padding-top: var(--space-md);
      border-top: 1px solid var(--border);
      flex: 1;
    }

    .preview-bar {
      height: 60px;
      background: var(--bg-light);
      border-radius: var(--radius-sm);
      display: flex;
      align-items: center;
      padding: 0 var(--space-sm);
      gap: var(--space-xs);
    }

    .preview-line {
      height: 8px;
      background: var(--border);
      border-radius: 4px;
      flex: 1;
    }

    .preview-line.short {
      flex: 0.3;
    }

    .preview-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--accent);
    }

    .preview-chart {
      display: flex;
      align-items: flex-end;
      gap: 4px;
      height: 40px;
    }

    .preview-bar-chart {
      width: 8px;
      background: linear-gradient(180deg, var(--accent) 0%, rgba(85, 224, 213, 0.3) 100%);
      border-radius: 2px;
    }

    .preview-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .preview-item {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .preview-avatar {
      width: 24px;
      height: 24px;
      background: var(--border);
      border-radius: 50%;
    }

    .preview-text {
      flex: 1;
      height: 6px;
      background: var(--border);
      border-radius: 3px;
    }

    .preview-badge {
      width: 40px;
      height: 16px;
      background: rgba(85, 224, 213, 0.2);
      border-radius: 4px;
    }

    @media (max-width: 1200px) {
      .modules-grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    @media (max-width: 1024px) {
      .modules-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: var(--space-md);
      }

      .module-card.large {
        grid-column: span 2;
        grid-row: span 1;
      }
    }

    @media (max-width: 768px) {
      .modules-section {
        padding: var(--space-2xl) 0;
      }

      .modules-grid {
        grid-template-columns: 1fr;
      }

      .module-card.large {
        grid-column: span 1;
      }

      .module-card {
        padding: var(--space-lg);
      }
    }
  `],
  template: `
    <section class="modules-section" id="modules">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Everything your volunteer operations team needs</h2>
          <p class="section-subtitle">Comprehensive modules designed for large-scale volunteer coordination and event workforce management</p>
        </div>

        <div class="modules-grid">
          @for (module of modules; track module.id) {
            <div class="module-card" [class.large]="module.isLarge">
              <div class="module-icon">
                @switch (module.icon) {
                  @case ('users') {
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/>
                      <circle cx="9" cy="7" r="4"/>
                      <path d="M22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
                    </svg>
                  }
                  @case ('file-text') {
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                      <polyline points="14 2 14 8 20 8"/>
                      <line x1="16" y1="13" x2="8" y2="13"/>
                      <line x1="16" y1="17" x2="8" y2="17"/>
                    </svg>
                  }
                  @case ('shield-check') {
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                      <polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                  }
                  @case ('book-open') {
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/>
                      <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/>
                    </svg>
                  }
                  @case ('calendar') {
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                      <line x1="16" y1="2" x2="16" y2="6"/>
                      <line x1="8" y1="2" x2="8" y2="6"/>
                      <line x1="3" y1="10" x2="21" y2="10"/>
                    </svg>
                  }
                  @case ('clock') {
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                  }
                  @case ('message-square') {
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
                    </svg>
                  }
                  @case ('bar-chart-2') {
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <line x1="18" y1="20" x2="18" y2="10"/>
                      <line x1="12" y1="20" x2="12" y2="4"/>
                      <line x1="6" y1="20" x2="6" y2="14"/>
                    </svg>
                  }
                  @case ('award') {
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="8" r="7"/>
                      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
                    </svg>
                  }
                  @case ('lock') {
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                      <path d="M7 11V7a5 5 0 0110 0v4"/>
                    </svg>
                  }
                }
              </div>
              <h3 class="module-title">{{ module.title }}</h3>
              <p class="module-description">{{ module.description }}</p>

              @if (module.isLarge) {
                <div class="module-preview">
                  @if (module.id === 6) {
                    <div class="preview-chart">
                      <div class="preview-bar-chart" style="height: 60%"></div>
                      <div class="preview-bar-chart" style="height: 80%"></div>
                      <div class="preview-bar-chart" style="height: 45%"></div>
                      <div class="preview-bar-chart" style="height: 90%"></div>
                      <div class="preview-bar-chart" style="height: 70%"></div>
                      <div class="preview-bar-chart" style="height: 55%"></div>
                      <div class="preview-bar-chart" style="height: 85%"></div>
                      <div class="preview-bar-chart" style="height: 95%"></div>
                      <div class="preview-bar-chart" style="height: 65%"></div>
                      <div class="preview-bar-chart" style="height: 75%"></div>
                    </div>
                  } @else if (module.id === 1) {
                    <div class="preview-list">
                      <div class="preview-item">
                        <div class="preview-avatar"></div>
                        <div class="preview-text"></div>
                        <div class="preview-badge"></div>
                      </div>
                      <div class="preview-item">
                        <div class="preview-avatar"></div>
                        <div class="preview-text"></div>
                        <div class="preview-badge"></div>
                      </div>
                    </div>
                  }
                </div>
              }
            </div>
          }
        </div>
      </div>
    </section>
  `
})
export class ModulesComponent {
  modules: Module[] = [
    {
      id: 1,
      title: 'Volunteer Registration',
      description: 'Capture volunteer applications with custom forms, document uploads, and preference selection workflows.',
      icon: 'users',
      isLarge: true
    },
    {
      id: 2,
      title: 'Application Management',
      description: 'Review, filter, and manage volunteer applications with status tracking and bulk actions.',
      icon: 'file-text'
    },
    {
      id: 3,
      title: 'Screening & Verification',
      description: 'Validate documents, run background checks, and approve eligible volunteers systematically.',
      icon: 'shield-check'
    },
    {
      id: 4,
      title: 'Training Management',
      description: 'Assign modules, track completion progress, and ensure volunteers meet event requirements.',
      icon: 'book-open'
    },
    {
      id: 5,
      title: 'Shift & Duty Scheduling',
      description: 'Create schedules, assign duties, and manage shifts across venues and time slots.',
      icon: 'calendar'
    },
    {
      id: 6,
      title: 'Attendance Tracking',
      description: 'Monitor check-ins, check-outs, breaks, and real-time attendance across all locations.',
      icon: 'clock',
      isLarge: true
    },
    {
      id: 7,
      title: 'Communication Center',
      description: 'Send notifications, reminders, and updates via email, SMS, and in-app messaging.',
      icon: 'message-square'
    },
    {
      id: 8,
      title: 'Reports & Analytics',
      description: 'Generate insights on volunteer performance, event metrics, and operational efficiency.',
      icon: 'bar-chart-2'
    },
    {
      id: 9,
      title: 'Certificate & Recognition',
      description: 'Issue verified certificates, track volunteer hours, and manage recognition programs.',
      icon: 'award'
    },
    {
      id: 10,
      title: 'Role-Based Access Control',
      description: 'Configure permissions, manage user roles, and secure data access across teams.',
      icon: 'lock'
    }
  ];
}

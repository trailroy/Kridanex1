import { Component, signal } from '@angular/core';

interface UserRole {
  id: string;
  title: string;
  description: string;
  metrics: { label: string; value: string; change?: string }[];
  activities: { text: string; time: string }[];
}

@Component({
  selector: 'app-dashboards',
  standalone: true,
  styles: [`
    .dashboards-section {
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
      max-width: 700px;
      margin: 0 auto;
    }

    .dashboardcontainer {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 var(--space-md);
    }

    .role-tabs {
      display: flex;
      justify-content: center;
      gap: var(--space-sm);
      margin-bottom: var(--space-2xl);
      flex-wrap: wrap;
      padding: var(--space-sm);
      background: var(--bg-light);
      border-radius: var(--radius-pill);
    }

    .role-tab {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 24px;
      background: transparent;
      border: none;
      font-size: 15px;
      font-weight: 600;
      color: var(--text-muted);
      cursor: pointer;
      border-radius: var(--radius-pill);
      transition: all var(--transition-base);
    }

    .role-tab:hover {
      color: var(--text-body);
    }

    .role-tab.active {
      background: white;
      color: var(--primary);
      box-shadow: var(--shadow-sm);
    }

    .role-tab svg {
      width: 18px;
      height: 18px;
    }

    .dashboard-wrapper {
      display: grid;
      grid-template-columns: 1fr;
      gap: var(--space-xl);
    }

    .role-description {
      text-align: center;
      max-width: 800px;
      margin: 0 auto var(--space-2xl);
    }

    .role-title-display {
      font-size: 28px;
      font-weight: 700;
      color: var(--primary);
      margin-bottom: var(--space-sm);
    }

    .role-desc-text {
      font-size: 16px;
      color: var(--text-body);
      line-height: 1.6;
    }

    .dashboard-mockup {
      background: var(--bg-light);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      overflow: hidden;
    }

    .mockup-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: var(--space-md) var(--space-lg);
      background: white;
      border-bottom: 1px solid var(--border);
    }

    .mockup-title {
      display: flex;
      align-items: center;
      gap: var(--space-sm);
      font-weight: 600;
      color: var(--text-heading);
    }

    .mockup-title-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--accent);
    }

    .mockup-actions {
      display: flex;
      gap: var(--space-sm);
    }

    .mockup-action {
      width: 32px;
      height: 32px;
      background: var(--bg-light);
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-muted);
    }

    .mockup-content {
      padding: var(--space-lg);
    }

    .stats-row {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: var(--space-md);
      margin-bottom: var(--space-lg);
    }

    .stat-card {
      background: white;
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: var(--space-md);
    }

    .stat-label {
      font-size: 12px;
      color: var(--text-muted);
      margin-bottom: 6px;
    }

    .stat-value {
      font-size: 28px;
      font-weight: 800;
      color: var(--primary);
      font-family: var(--font-heading);
    }

    .stat-change {
      font-size: 12px;
      display: flex;
      align-items: center;
      gap: 4px;
      margin-top: 4px;
    }

    .stat-change.positive {
      color: var(--success);
    }

    .stat-change.negative {
      color: var(--error);
    }

    .dashboard-panels {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: var(--space-md);
    }

    .panel-card {
      background: white;
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: var(--space-md);
    }

    .panel-title {
      font-size: 14px;
      font-weight: 700;
      color: var(--text-heading);
      margin-bottom: var(--space-md);
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .panel-title-badge {
      background: rgba(85, 224, 213, 0.15);
      color: var(--primary);
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 11px;
      font-weight: 600;
    }

    .chart-placeholder {
      height: 140px;
      display: flex;
      align-items: flex-end;
      gap: 8px;
      padding: var(--space-sm) 0;
    }

    .chart-bar {
      flex: 1;
      background: linear-gradient(180deg, var(--accent) 0%, rgba(85, 224, 213, 0.3) 100%);
      border-radius: 4px 4px 0 0;
      min-height: 20px;
    }

    .activity-list {
      display: flex;
      flex-direction: column;
      gap: var(--space-sm);
    }

    .activity-item {
      display: flex;
      align-items: center;
      gap: var(--space-sm);
      padding: var(--space-sm);
      background: var(--bg-light);
      border-radius: var(--radius-sm);
    }

    .activity-avatar {
      width: 36px;
      height: 36px;
      background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 12px;
      font-weight: 600;
    }

    .activity-content {
      flex: 1;
    }

    .activity-text {
      font-size: 13px;
      color: var(--text-body);
    }

    .activity-time {
      font-size: 11px;
      color: var(--text-muted);
    }

    .table-preview {
      width: 100%;
      border-collapse: collapse;
    }

    .table-preview th {
      text-align: left;
      padding: 12px;
      font-size: 12px;
      font-weight: 600;
      color: var(--text-muted);
      border-bottom: 1px solid var(--border);
    }

    .table-preview td {
      padding: 12px;
      font-size: 13px;
      color: var(--text-body);
      border-bottom: 1px solid var(--border);
    }

    .status-badge {
      padding: 4px 10px;
      border-radius: var(--radius-pill);
      font-size: 11px;
      font-weight: 600;
    }

    .status-badge.active {
      background: rgba(22, 163, 74, 0.1);
      color: var(--success);
    }

    .status-badge.pending {
      background: rgba(245, 158, 11, 0.1);
      color: var(--warning);
    }

    .status-badge.verified {
      background: rgba(85, 224, 213, 0.15);
      color: var(--accent);
    }

    @media (max-width: 1024px) {
      .stats-row {
        grid-template-columns: repeat(2, 1fr);
      }

      .dashboard-panels {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 768px) {
      .dashboards-section {
        padding: var(--space-2xl) 0;
      }

      .role-tabs {
        gap: var(--space-xs);
      }

      .role-tab {
        padding: 10px 16px;
        font-size: 13px;
      }

      .stats-row {
        grid-template-columns: 1fr;
      }

      .stat-value {
        font-size: 24px;
      }
    }
  `],
  template: `
    <section class="dashboards-section" id="dashboards">
      <div class="dashboardcontainer">
        <div class="section-header">
          <h2 class="section-title">Role-based dashboards for every operational layer</h2>
          <p class="section-subtitle">Purpose-built interfaces for Super Admins, Coordinators, Volunteers, and On-ground Staff</p>
        </div>

        <div class="role-tabs" role="tablist">
          @for (role of roles; track role.id) {
            <button
              class="role-tab"
              [class.active]="activeRole() === role.id"
              (click)="activeRole.set(role.id)"
              role="tab"
              [attr.aria-selected]="activeRole() === role.id"
            >
              @if (role.id === 'super-admin') {
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"/>
                </svg>
              }
              @if (role.id === 'admin') {
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
                </svg>
              }
              @if (role.id === 'coordinator') {
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="3" width="7" height="7"/>
                  <rect x="14" y="3" width="7" height="7"/>
                  <rect x="14" y="14" width="7" height="7"/>
                  <rect x="3" y="14" width="7" height="7"/>
                </svg>
              }
              @if (role.id === 'volunteer') {
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              }
              @if (role.id === 'staff') {
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
                </svg>
              }
              {{ role.title }}
            </button>
          }
        </div>

        @for (role of roles; track role.id) {
          @if (activeRole() === role.id) {
            <div class="role-description">
              <h3 class="role-title-display">{{ role.title }}</h3>
              <p class="role-desc-text">{{ role.description }}</p>
            </div>
          }
        }

        <div class="dashboard-mockup">
          <div class="mockup-header">
            <div class="mockup-title">
              <span class="mockup-title-dot"></span>
              {{ getCurrentRole()?.title }} Dashboard
            </div>
            <div class="mockup-actions">
              <div class="mockup-action">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="M21 21l-4.35-4.35"/>
                </svg>
              </div>
              <div class="mockup-action">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
                  <polyline points="15 3 21 3 21 9"/>
                  <line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
              </div>
            </div>
          </div>
          <div class="mockup-content">
            <div class="stats-row">
              @for (metric of getCurrentRole()?.metrics; track metric.label) {
                <div class="stat-card">
                  <div class="stat-label">{{ metric.label }}</div>
                  <div class="stat-value">{{ metric.value }}</div>
                  @if (metric.change) {
                    <div class="stat-change positive">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="18 15 12 9 6 15"/>
                      </svg>
                      {{ metric.change }}
                    </div>
                  }
                </div>
              }
            </div>
            <div class="dashboard-panels">
              <div class="panel-card">
                <div class="panel-title">
                  Activity Overview
                  <span class="panel-title-badge">Live</span>
                </div>
                <div class="chart-placeholder">
                  <div class="chart-bar" style="height: 60%"></div>
                  <div class="chart-bar" style="height: 80%"></div>
                  <div class="chart-bar" style="height: 45%"></div>
                  <div class="chart-bar" style="height: 90%"></div>
                  <div class="chart-bar" style="height: 70%"></div>
                  <div class="chart-bar" style="height: 85%"></div>
                  <div class="chart-bar" style="height: 55%"></div>
                  <div class="chart-bar" style="height: 95%"></div>
                  <div class="chart-bar" style="height: 65%"></div>
                  <div class="chart-bar" style="height: 75%"></div>
                </div>
              </div>
              <div class="panel-card">
                <div class="panel-title">Recent Activity</div>
                <div class="activity-list">
                  @for (activity of getCurrentRole()?.activities; track activity.text) {
                    <div class="activity-item">
                      <div class="activity-avatar">{{ activity.text.charAt(0) }}</div>
                      <div class="activity-content">
                        <div class="activity-text">{{ activity.text }}</div>
                        <div class="activity-time">{{ activity.time }}</div>
                      </div>
                    </div>
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class DashboardsComponent {
  activeRole = signal('super-admin');

  roles: UserRole[] = [
    {
      id: 'super-admin',
      title: 'Super Admin',
      description: 'Manage organizations, events, roles, permissions, reports, and system-wide settings.',
      metrics: [
        { label: 'Organizations', value: '12', change: '+2' },
        { label: 'Total Events', value: '48', change: '+8' },
        { label: 'Active Users', value: '1,247', change: '+15%' },
        { label: 'System Health', value: '99.9%' }
      ],
      activities: [
        { text: 'New organization registered', time: '2 min ago' },
        { text: 'Admin role updated for SportsFed', time: '15 min ago' },
        { text: 'Annual report generated', time: '1 hour ago' },
        { text: 'System backup completed', time: '3 hours ago' }
      ]
    },
    {
      id: 'admin',
      title: 'Admin',
      description: 'Configure event workflows, approve volunteers, manage departments, and track performance.',
      metrics: [
        { label: 'Pending Approvals', value: '24' },
        { label: 'Active Volunteers', value: '2,847', change: '+12%' },
        { label: 'Departments', value: '16' },
        { label: 'Completion Rate', value: '94%' }
      ],
      activities: [
        { text: 'Approved 5 volunteer applications', time: '5 min ago' },
        { text: 'Training module updated', time: '30 min ago' },
        { text: 'Event schedule published', time: '2 hours ago' },
        { text: 'Venue assignment completed', time: '4 hours ago' }
      ]
    },
    {
      id: 'coordinator',
      title: 'Coordinator',
      description: 'Assign volunteers, manage shifts, communicate updates, and monitor attendance.',
      metrics: [
        { label: 'Assigned Volunteers', value: '156' },
        { label: 'Shifts Today', value: '12' },
        { label: 'Check-ins', value: '89%', change: '+5%' },
        { label: 'Pending Tasks', value: '8' }
      ],
      activities: [
        { text: 'Shift assignment completed', time: '10 min ago' },
        { text: 'Broadcast sent to 45 volunteers', time: '1 hour ago' },
        { text: 'Venue update received', time: '2 hours ago' },
        { text: 'Issue reported: Gate A', time: '3 hours ago' }
      ]
    },
    {
      id: 'volunteer',
      title: 'Volunteer',
      description: 'Apply for events, complete training, view schedules, check in, and receive certificates.',
      metrics: [
        { label: 'Hours Logged', value: '48' },
        { label: 'Events Attended', value: '6' },
        { label: 'Certificates', value: '4' },
        { label: 'Rating', value: '4.8/5' }
      ],
      activities: [
        { text: 'Checked in at Stadium Gate', time: 'Just now' },
        { text: 'Training module completed', time: '2 hours ago' },
        { text: 'Certificate received', time: 'Yesterday' },
        { text: 'Shift reminder received', time: '2 days ago' }
      ]
    },
    {
      id: 'staff',
      title: 'On-ground Staff',
      description: 'Verify volunteer presence, assist check-ins, report issues, and update field-level status.',
      metrics: [
        { label: 'Check-ins Today', value: '234' },
        { label: 'Issues Resolved', value: '12' },
        { label: 'Vendors Active', value: '8' },
        { label: 'Response Time', value: '4 min' }
      ],
      activities: [
        { text: 'Volunteer verified at Entry B', time: '3 min ago' },
        { text: 'Issue resolved: Badge printing', time: '20 min ago' },
        { text: 'Crowd density updated', time: '45 min ago' },
        { text: 'Emergency alert cleared', time: '1 hour ago' }
      ]
    }
  ];

  getCurrentRole(): UserRole | undefined {
    return this.roles.find(role => role.id === this.activeRole());
  }
}

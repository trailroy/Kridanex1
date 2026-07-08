import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  styles: [`
    .hero {
      min-height: 100vh;
      background: linear-gradient(135deg, var(--primary) 0%, #0a2060 100%);
      display: flex;
      align-items: center;
      padding-top: 72px;
      position: relative;
      overflow: hidden;
    }

    .hero::before {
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

    .hero-grid {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image:
        linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
      background-size: 60px 60px;
      pointer-events: none;
    }

    .hero-container {
      max-width: 1280px;
      margin: 0 auto;
      padding: var(--space-3xl) var(--space-md);
      display: grid;
      grid-template-columns: 1fr 1.2fr;
      gap: var(--space-3xl);
      align-items: center;
      position: relative;
      z-index: 1;
    }

    .hero-content {
      color: white;
    }

    .hero-title {
      font-size: var(--fs-hero);
      line-height: 1.1;
      margin-bottom: var(--space-lg);
      color: white;
      letter-spacing: -0.03em;
    }

    .hero-title-highlight {
      color: var(--accent);
    }

    .hero-subtitle {
      font-size: 18px;
      line-height: 1.7;
      color: rgba(255, 255, 255, 0.75);
      margin-bottom: var(--space-xl);
      max-width: 540px;
    }

    .hero-cta-group {
      display: flex;
      gap: var(--space-sm);
      flex-wrap: wrap;
    }

    .btn-hero-primary {
      display: inline-flex;
      align-items: center;
      gap: var(--space-xs);
      padding: 16px 32px;
      background: white;
      color: var(--primary);
      font-weight: 600;
      border-radius: var(--radius-pill);
      border: none;
      cursor: pointer;
      transition: all var(--transition-base);
      font-size: 16px;
    }

    .btn-hero-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
    }

    .btn-hero-primary svg {
      width: 18px;
      height: 18px;
    }

    .btn-hero-secondary {
      display: inline-flex;
      align-items: center;
      gap: var(--space-xs);
      padding: 16px 32px;
      background: transparent;
      color: white;
      font-weight: 600;
      border-radius: var(--radius-pill);
      border: 1px solid rgba(255, 255, 255, 0.3);
      cursor: pointer;
      transition: all var(--transition-base);
      font-size: 16px;
    }

    .btn-hero-secondary:hover {
      background: rgba(255, 255, 255, 0.1);
      border-color: rgba(255, 255, 255, 0.5);
    }

    .hero-visual {
      position: relative;
    }

    .dashboard-mockup {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: var(--radius-lg);
      padding: 20px;
      position: relative;
    }

    .dashboard-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 20px;
      padding-bottom: 16px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .dashboard-title {
      font-size: 14px;
      font-weight: 600;
      color: white;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .dashboard-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--accent);
    }

    .dashboard-tabs {
      display: flex;
      gap: 8px;
    }

    .dashboard-tab {
      padding: 6px 12px;
      font-size: 11px;
      border-radius: var(--radius-sm);
      background: rgba(255, 255, 255, 0.05);
      color: rgba(255, 255, 255, 0.6);
    }

    .dashboard-tab.active {
      background: var(--accent);
      color: var(--primary);
    }

    .dashboard-content {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 16px;
    }

    .dashboard-main {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .metrics-row {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
    }

    .metric-card {
      background: rgba(255, 255, 255, 0.08);
      border-radius: var(--radius-md);
      padding: 16px;
    }

    .metric-label {
      font-size: 11px;
      color: rgba(255, 255, 255, 0.5);
      margin-bottom: 4px;
    }

    .metric-value {
      font-size: 24px;
      font-weight: 700;
      color: white;
    }

    .metric-value.accent {
      color: var(--accent);
    }

    .metric-change {
      font-size: 11px;
      color: var(--success);
      display: flex;
      align-items: center;
      gap: 4px;
      margin-top: 4px;
    }

    .chart-area {
      background: rgba(255, 255, 255, 0.05);
      border-radius: var(--radius-md);
      padding: 16px;
      flex: 1;
    }

    .chart-bars {
      display: flex;
      align-items: flex-end;
      gap: 8px;
      height: 100px;
      padding-top: 16px;
    }

    .chart-bar {
      flex: 1;
      background: linear-gradient(180deg, var(--accent) 0%, rgba(85, 224, 213, 0.3) 100%);
      border-radius: 4px 4px 0 0;
      min-height: 20px;
    }

    .dashboard-sidebar {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .sidebar-card {
      background: rgba(255, 255, 255, 0.08);
      border-radius: var(--radius-md);
      padding: 12px;
    }

    .sidebar-title {
      font-size: 11px;
      color: rgba(255, 255, 255, 0.5);
      margin-bottom: 8px;
    }

    .sidebar-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .sidebar-item {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      color: rgba(255, 255, 255, 0.8);
    }

    .sidebar-avatar {
      width: 24px;
      height: 24px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 10px;
      font-weight: 600;
    }

    .floating-card {
      position: absolute;
      background: white;
      border-radius: var(--radius-md);
      padding: 12px 16px;
      box-shadow: 0 16px 48px rgba(0, 0, 0, 0.3);
      animation: float 6s ease-in-out infinite;
    }

    .floating-card-1 {
      top: -20px;
      right: -40px;
      animation-delay: 0s;
    }

    .floating-card-2 {
      bottom: 60px;
      left: -30px;
      animation-delay: 2s;
    }

    .floating-card-3 {
      bottom: -20px;
      right: 20px;
      animation-delay: 4s;
    }

    .floating-stat {
      font-size: 20px;
      font-weight: 700;
      color: var(--primary);
    }

    .floating-label {
      font-size: 11px;
      color: var(--text-muted);
    }

    .floating-icon {
      width: 32px;
      height: 32px;
      background: rgba(85, 224, 213, 0.15);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--accent);
      margin-bottom: 4px;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }

    @media (max-width: 1024px) {
      .hero-container {
        grid-template-columns: 1fr;
        text-align: center;
      }

      .hero-subtitle {
        margin-left: auto;
        margin-right: auto;
      }

      .hero-cta-group {
        justify-content: center;
      }

      .hero-visual {
        display: none;
      }

      .floating-card {
        display: none;
      }
    }

    @media (max-width: 768px) {
      .hero {
        min-height: auto;
        padding: 120px 0 var(--space-2xl);
      }

      .hero-title {
        font-size: var(--fs-hero);
      }

      .hero-subtitle {
        font-size: 16px;
      }

      .btn-hero-primary, .btn-hero-secondary {
        padding: 14px 24px;
        font-size: 15px;
      }
    }
  `],
  template: `
    <section class="hero" id="platform">
      <div class="hero-grid"></div>
      <div class="hero-container container">
        <div class="hero-content">
          <h1 class="hero-title">
            Manage Volunteers at <span class="hero-title-highlight">Scale</span> with Confidence
          </h1>
          <p class="hero-subtitle">
            KridaNex helps organizations recruit, verify, train, schedule, track, and recognize volunteers across sports events, government programs, and large-scale public initiatives.
          </p>
          <div class="hero-cta-group">
            <button class="btn-hero-primary">
              Book Demo
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
            <button class="btn-hero-secondary">
              Explore Platform
            </button>
          </div>
        </div>
        <div class="hero-visual">
          <div class="dashboard-mockup">
            <div class="dashboard-header">
              <div class="dashboard-title">
                <span class="dashboard-dot"></span>
                Volunteer Dashboard
              </div>
              <div class="dashboard-tabs">
                <span class="dashboard-tab active">Overview</span>
                <span class="dashboard-tab">Events</span>
                <span class="dashboard-tab">Reports</span>
              </div>
            </div>
            <div class="dashboard-content">
              <div class="dashboard-main">
                <div class="metrics-row">
                  <div class="metric-card">
                    <div class="metric-label">Active Volunteers</div>
                    <div class="metric-value">2,847</div>
                    <div class="metric-change">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="18 15 12 9 6 15"/>
                      </svg>
                      +12%
                    </div>
                  </div>
                  <div class="metric-card">
                    <div class="metric-label">Events Active</div>
                    <div class="metric-value accent">24</div>
                  </div>
                  <div class="metric-card">
                    <div class="metric-label">Hours Logged</div>
                    <div class="metric-value">18.5K</div>
                  </div>
                </div>
                <div class="chart-area">
                  <div class="sidebar-title">Volunteer Attendance Trend</div>
                  <div class="chart-bars">
                    <div class="chart-bar" style="height: 60%"></div>
                    <div class="chart-bar" style="height: 80%"></div>
                    <div class="chart-bar" style="height: 45%"></div>
                    <div class="chart-bar" style="height: 90%"></div>
                    <div class="chart-bar" style="height: 70%"></div>
                    <div class="chart-bar" style="height: 85%"></div>
                    <div class="chart-bar" style="height: 95%"></div>
                  </div>
                </div>
              </div>
              <div class="dashboard-sidebar">
                <div class="sidebar-card">
                  <div class="sidebar-title">Recent Applications</div>
                  <div class="sidebar-list">
                    <div class="sidebar-item">
                      <span class="sidebar-avatar">AK</span>
                      Amit Kumar
                    </div>
                    <div class="sidebar-item">
                      <span class="sidebar-avatar">PS</span>
                      Priya Sharma
                    </div>
                    <div class="sidebar-item">
                      <span class="sidebar-avatar">RV</span>
                      Rahul Verma
                    </div>
                  </div>
                </div>
                <div class="sidebar-card">
                  <div class="sidebar-title">Pending Approvals</div>
                  <div class="sidebar-list">
                    <div class="sidebar-item">
                      <span class="sidebar-avatar" style="background: rgba(245, 158, 11, 0.2)">8</span>
                      Applications
                    </div>
                    <div class="sidebar-item">
                      <span class="sidebar-avatar" style="background: rgba(22, 163, 74, 0.2)">3</span>
                      Certificates
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="floating-card floating-card-1">
            <div class="floating-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
              </svg>
            </div>
            <div class="floating-stat">50K+</div>
            <div class="floating-label">Volunteers Managed</div>
          </div>
          <div class="floating-card floating-card-2">
            <div class="floating-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
            <div class="floating-stat">98%</div>
            <div class="floating-label">Satisfaction Rate</div>
          </div>
          <div class="floating-card floating-card-3">
            <div class="floating-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
            </div>
            <div class="floating-stat">500+</div>
            <div class="floating-label">Events Supported</div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class HeroComponent {}

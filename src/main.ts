import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';

import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { TrustedByComponent } from './components/trusted-by/trusted-by.component';
import { LifecycleComponent } from './components/lifecycle/lifecycle.component';
import { ModulesComponent } from './components/modules/modules.component';
import { DashboardsComponent } from './components/dashboards/dashboards.component';
import { WhyKridanexComponent } from './components/why-kridanex/why-kridanex.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    TrustedByComponent,
    LifecycleComponent,
    ModulesComponent,
    DashboardsComponent,
    WhyKridanexComponent,
    FooterComponent
  ],
  template: `
    <app-navbar></app-navbar>
    <main>
      <app-hero></app-hero>
      <app-trusted-by></app-trusted-by>
      <app-lifecycle></app-lifecycle>
      <app-modules></app-modules>
      <app-dashboards></app-dashboards>
      <app-why-kridanex></app-why-kridanex>
      <app-footer></app-footer>
    </main>
  `
})
export class App {}

bootstrapApplication(App);

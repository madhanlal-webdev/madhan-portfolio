import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  number: string;
  category: string;
  title: string;
  description: string;
  stack: string[];
  icon: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html'
})
export class AppComponent {
  menuOpen = false;

  readonly skills = [
    { name: 'Angular', level: 'Frontend framework' },
    { name: 'TypeScript', level: 'Application logic' },
    { name: 'JavaScript', level: 'ES6+' },
    { name: 'HTML5 & CSS3', level: 'Responsive UI' },
    { name: 'Bootstrap', level: 'Layout & components' },
    { name: 'REST APIs', level: 'API integration' }
  ];

  readonly projects: Project[] = [
    {
      number: '01',
      category: 'Enterprise Appliaction Development',
      title: 'Global Workforce Time & Attendance Management System',
      description: 'A centralized employee management management platform designed to streamline HR operations, including employee profile,attendance tracking, leave management,approval workflows, and reporting.Developed responsive and reusable UI components using Angular and intergrated REST APIs to deliver effecient and user-friendly business workflows.',
      stack: ['Angular', 'TypeScript', 'REST APIs','HTML5','CSS3','Bootstrap'],
      icon: '◷'
    },
    {
      number: '02',
      category: 'Banking & Financial Solutions',
      title: 'Enterprise Finance Management Platform',
      description: 'Developed and maintained a responsive enterprise financial management platform designed to streamline business operations, financial data monitoring, dashboards, and reporting activities. Built interactive UI screens, reusable Angular components, and integrated REST APIs to provide efficient data access, improved usability, and a consistent user experience across devices.',
      stack: ['Angular', 'TypeScript', 'REST APIs','HTML5','CSS3','Bootstrap'],
      icon: '₹'
    },
    {
      number: '03',
      category: 'Business Process Automation',
      title: 'Workflow Automation System',
      description: 'Developed and enhanced an enterprise workflow automation system to streamline business processes, minimize manual tasks, and improve operational efficiency. Built interactive Angular-based modules for workflow creation, task management, approval tracking, and status monitoring. Integrated REST APIs, implemented dynamic forms and validations, and developed responsive UI components to deliver a consistent and user-friendly experience.',
      stack: ['Angular', 'TypeScript', 'REST APIs','HTML5','CSS3','Bootstrap'],
      icon: '⚙'
    }
  ];

  readonly highlights = [
    'Develop responsive and reusable UI components',
    'Integrate REST APIs and handle success and error responses',
    'Build forms with validations and dynamic workflows',
    'Troubleshoot UI issues and improve user experience',
    'Collaborate with backend developers, QA and business teams'
  ];

  closeMenu(): void {
    this.menuOpen = false;
  }
}

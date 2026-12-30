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
    { name: 'PrimeNG', level: 'UI components' },
    { name: 'REST APIs', level: 'API integration' },
    { name: 'Git', level: 'Version control' }
  ];

  readonly projects: Project[] = [
    {
      number: '01',
      category: 'PERFORMANCE MANAGEMENT',
      title: 'Performance Management System',
      description: 'Employee and manager workflows, Performance Improvement Plan screens, configuration pages, form validations, search, pagination and API integrations.',
      stack: ['Angular', 'TypeScript', 'PrimeNG', 'REST APIs'],
      icon: '↗'
    },
    {
      number: '02',
      category: 'TRAVEL MANAGEMENT',
      title: 'Travel Management Application',
      description: 'Travel request and approval flows, visa information, booking details, document uploads, dynamic forms and response handling.',
      stack: ['Angular', 'TypeScript', 'HTML', 'CSS'],
      icon: '✈'
    },
    {
      number: '03',
      category: 'ERP & PROCUREMENT',
      title: 'ERP & Procurement Application',
      description: 'Purchase order screens, data tables, form validations, custom UI components, upload workflows and Odoo interface enhancements.',
      stack: ['Odoo', 'JavaScript', 'XML', 'HTML/CSS'],
      icon: '▦'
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

import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { navigation, NavItem } from '../data/navigation';
import { CustomerLoginModalComponent } from './customer-login-modal.component';
import { CustomerLoginService } from './customer-login.service';

@Component({
  selector: 'app-root',
  imports: [NgFor, NgIf, CustomerLoginModalComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {
  readonly navigation = navigation;
  readonly quickActions = [
    { icon: '⌂', label: 'Buy a home' }, { icon: '▣', label: 'Get a card' },
    { icon: '◌', label: 'Open an account' }, { icon: '↗', label: 'Make a payment' }
  ];
  readonly supportLinks = ['Find a branch', 'Get in touch', 'Help & support'];
  activeMenu: string | null = null;
  mobileOpen = false;
  mobileMenu: string | null = null;
  constructor(readonly customerLogin: CustomerLoginService) {}

  get activeItem(): NavItem | undefined {
    return this.navigation.find((item) => item.label === this.activeMenu);
  }

  toggleMenu(label: string): void { this.activeMenu = this.activeMenu === label ? null : label; }
  toggleMobileMenu(label: string): void { this.mobileMenu = this.mobileMenu === label ? null : label; }
  closeMenu(): void { this.activeMenu = null; }
  preventNavigation(event: Event): void { event.preventDefault(); }

}

import { Component, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.css'],
})
export class LandingComponent implements AfterViewInit {
  constructor(private router: Router) {}

  ngAfterViewInit(): void {
    const btnStart = document.getElementById('btnStart');
    const landing = document.querySelector('.landing-container') as HTMLElement | null;
    const section = document.querySelector('.section-container') as HTMLElement | null;
    const tabLogin = document.getElementById('tabLogin');
    const tabSignup = document.getElementById('tabSignup');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const verifyBtns = document.querySelectorAll('.verify button');
    const loginBtn = document.querySelector('#loginForm .btn'); // ✅ select Log In button

    btnStart?.addEventListener('click', () => {
      if (landing && section) {
        landing.style.opacity = '0';
        setTimeout(() => {
          landing.style.display = 'none';
          section.style.display = 'flex';
        }, 600);
      }
    });

    tabLogin?.addEventListener('click', () => {
      tabLogin.classList.add('active');
      tabSignup?.classList.remove('active');
      loginForm?.classList.add('active');
      signupForm?.classList.remove('active');
    });

    tabSignup?.addEventListener('click', () => {
      tabSignup.classList.add('active');
      tabLogin?.classList.remove('active');
      signupForm?.classList.add('active');
      loginForm?.classList.remove('active');
    });

    verifyBtns.forEach((btn) => {
      btn.addEventListener('click', (event) => {
        const target = (event.target as HTMLButtonElement).innerText.trim();
        if (target === 'Sign Up') tabSignup?.click();
        else if (target === 'Log In') tabLogin?.click();
      });
    });

    // ✅ navigate to home when login clicked
    loginBtn?.addEventListener('click', () => {
      this.router.navigate(['/home']);
    });
  }

  // ✅ also works if using (click)="goToHome()" in HTML
  goToHome(): void {
    this.router.navigate(['/home']);
  }
}

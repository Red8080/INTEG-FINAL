import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular/standalone';
import { AppComponent } from './app/app.component';
import { appRoutes } from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(appRoutes),
    provideIonicAngular(), 
  ],
})
  .then((appRef) => {
    const loader = document.getElementById('global-loader');
    if (loader) {
      setTimeout(() => {
        loader.style.opacity = '0';
        loader.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
          loader.style.display = 'none';
        }, 500);
      }, 2000);
    }

    const router = appRef.injector.get(Router);
    document.addEventListener('click', (event) => {
      const target = event.target as HTMLElement;
      if (target.matches('#loginForm .btn')) {
        router.navigate(['/home']);
      }
    });
  })
  .catch((err) => console.error(err));

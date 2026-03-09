import { inject } from '@angular/core';
import { Router, CanActivateFn, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from '../auth/auth.service';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  const expectedRoles = route.data['roles'] as Array<string>;
  const userRole = authService.currentUserValue?.role;

  if (authService.isAuthenticated() && userRole && expectedRoles.includes(userRole)) {
    return true;
  }
  
  // If not authorized for role, redirect to dashboard or login
  router.navigate(['/dashboard']);
  return false;
};

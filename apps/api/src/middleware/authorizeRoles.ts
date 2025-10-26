import type { Response, NextFunction } from 'express';
import type { AuthenticatedRequest } from './verifyToken';

export function authorizeRoles(...roles: string[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const userRole = req.user?.role;
    if (!userRole || !roles.includes(userRole)) {
      return res.status(403).json({ error: 'Forbidden', details: 'Insufficient permissions' });
    }
    return next();
  };
}

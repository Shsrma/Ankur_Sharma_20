/**
 * Admin authentication middleware
 * Protects administrative endpoints from unauthorized access
 */
export const requireAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const adminKeyHeader = req.headers['x-admin-key'];
  const expectedKey = process.env.ADMIN_SECRET_KEY || 'ankur_portfolio_admin_secret_2026_jwt';

  let token = null;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1];
  } else if (adminKeyHeader) {
    token = adminKeyHeader;
  }

  if (!token || token !== expectedKey) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized: Admin authentication required to access this resource.',
    });
  }

  next();
};

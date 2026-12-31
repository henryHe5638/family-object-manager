import { Router } from 'express';
import db from '../database';
import { authMiddleware } from '../middleware/auth';

const router: Router = Router();

router.use(authMiddleware);

router.get('/', (req: any, res) => {
  try {
    const itemVisibility = req.role === 'admin'
      ? ''
      : 'AND (is_private = 0 OR created_by = ? OR created_by IS NULL)';
    const drawerVisibility = req.role === 'admin'
      ? ''
      : 'AND (is_private = 0 OR created_by = ? OR created_by IS NULL)';
    const itemParams = req.role === 'admin' ? [] : [req.userId];
    const drawerParams = req.role === 'admin' ? [] : [req.userId];
    const today = new Date().toISOString().split('T')[0];
    const futureDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

    const totalItems = db.prepare(
      `SELECT COUNT(*) as count FROM items WHERE 1 = 1 ${itemVisibility}`
    ).get(...itemParams) as any;
    const totalDrawers = db.prepare(
      `SELECT COUNT(*) as count FROM drawers WHERE 1 = 1 ${drawerVisibility}`
    ).get(...drawerParams) as any;
    const expiringItems = db.prepare(`
      SELECT COUNT(*) as count FROM items
      WHERE expiry_date BETWEEN ? AND ?
        AND (status IS NULL OR status != 'discarded') ${itemVisibility}
    `).get(today, futureDate, ...itemParams) as any;
    const expiredItems = db.prepare(`
      SELECT COUNT(*) as count FROM items
      WHERE expiry_date < ?
        AND (status IS NULL OR status != 'discarded') ${itemVisibility}
    `).get(today, ...itemParams) as any;
    const recentItems = db.prepare(`
      SELECT i.id, i.name, i.created_at, ic.name as category_name
      FROM items i
      LEFT JOIN item_categories ic ON i.item_category_id = ic.id
      WHERE 1 = 1 ${itemVisibility.replace(/is_private/g, 'i.is_private').replace(/created_by/g, 'i.created_by')}
      ORDER BY i.created_at DESC, i.id DESC
      LIMIT 5
    `).all(...itemParams);

    res.json({
      totalItems: totalItems.count,
      totalDrawers: totalDrawers.count,
      expiringItems: expiringItems.count,
      expiredItems: expiredItems.count,
      recentItems,
    });
  } catch (error) {
    console.error('获取首页统计错误:', error);
    res.status(500).json({ error: '获取首页统计失败' });
  }
});

export default router;

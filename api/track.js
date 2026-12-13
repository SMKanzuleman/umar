import { Redis } from '@upstash/redis';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN
});

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { visitorId, page, referrer, platform, screen, timezone, language } = req.body || {};
    if (!visitorId) return res.status(400).json({ error: 'Missing visitorId' });

    const now = new Date().toISOString();
    const visitorKey = `visitor:${visitorId}`;

    const pipeline = redis.pipeline();
    pipeline.sadd('visitors:unique', visitorId);
    pipeline.incr('visitors:total_views');
    pipeline.hincrby(visitorKey, 'visitCount', 1);
    pipeline.hset(visitorKey, {
      visitorId,
      lastSeen: now,
      lastPage: page || '/',
      referrer: referrer || 'direct',
      country: req.headers['x-vercel-ip-country'] || 'unknown',
      city: decodeURIComponent(req.headers['x-vercel-ip-city'] || 'unknown'),
      platform: platform || 'unknown',
      screen: screen || 'unknown',
      timezone: timezone || 'unknown',
      language: language || 'en'
    });
    pipeline.hsetnx(visitorKey, 'firstSeen', now);
    pipeline.scard('visitors:unique');

    const results = await pipeline.exec();
    const uniqueVisitors = results[5] || 1;

    return res.status(200).json({ uniqueVisitors });
  }

  if (req.method === 'GET') {
    const uniqueVisitors = await redis.scard('visitors:unique');
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ uniqueVisitors: uniqueVisitors || 0 });
  }

  return res.status(405).end();
}

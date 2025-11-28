import axios from 'axios';
import Bottleneck from 'bottleneck';

const FIGMA_BASE = 'https://api.figma.com/v1';
const MAX_RETRIES = 3;
const MAX_RETRY_DELAY = 10_000;
const limiter = new Bottleneck({
  minTime: 1200, // ~50 requests per minute
  maxConcurrent: 1,
});
const cache = new Map();
const CACHE_TTL = 60 * 1000;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchFigmaFile(token, fileId) {
  if (!token || !fileId) {
    throw new Error('Missing Figma token or fileId');
  }

  const cacheKey = `${token}:${fileId}`;
  const cached = cache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }

  const request = () => axios.get(`${FIGMA_BASE}/files/${fileId}`, {
    headers: {
      'X-FIGMA-TOKEN': token,
    },
  });

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      const response = await limiter.schedule(request);
      cache.set(cacheKey, { data: response.data, timestamp: Date.now() });

      return response.data;
    } catch (error) {
      const status = error?.response?.status;

      if (status === 429 && attempt < MAX_RETRIES) {
        const rawRetryAfter = Number(error?.response?.headers?.['retry-after']) * 1000;
        const fallbackDelay = 2000 * attempt;
        const retryAfter = Math.min(
          MAX_RETRY_DELAY,
          Number.isFinite(rawRetryAfter) && rawRetryAfter > 0 ? rawRetryAfter : fallbackDelay,
        );
        console.warn(`[fetchFigmaFile] rate limit hit, retrying in ${retryAfter}ms (attempt ${attempt}/${MAX_RETRIES})`);
        await sleep(retryAfter);
        continue;
      }

      console.error('[fetchFigmaFile] error', error?.response?.data || error.message);
      const message = error?.response?.data?.err || 'Unable to fetch Figma file';
      const err = new Error(message);
      err.status = status || 500;
      throw err;
    }
  }

  throw new Error('Unable to fetch Figma file after retries');
}


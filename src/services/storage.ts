import { nanoid } from 'nanoid';
import { logger } from '../api/logger';


export interface UrlData {
  id: string;
  originalUrl: string;
  shortCode: string;
  createdAt: string;
  expiresAt: string;
  clicks: number;
}

const STORAGE_KEY = 'shortenedUrls';


export const getAllUrls = (): UrlData[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    logger.error('utils', 'Failed to parse URLs from local storage.');
    return [];
  }
};


export const createShortUrl = (originalUrl: string, validity: number = 30, customCode?: string): UrlData | null => {
  const urls = getAllUrls();
  const shortCode = customCode || nanoid(7); 

  if (urls.some(url => url.shortCode === shortCode)) {
    logger.error('api', `Shortcode collision detected for: ${shortCode}`);
    return null; 
  }

  const now = new Date();
  const expiry = new Date(now.getTime() + validity * 60 * 1000); // validity in minutes

  const newUrl: UrlData = {
    id: nanoid(),
    originalUrl,
    shortCode,
    createdAt: now.toISOString(),
    expiresAt: expiry.toISOString(),
    clicks: 0,
  };

  urls.push(newUrl);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(urls));
  logger.info('api', `Successfully created short URL for ${originalUrl}`);
  return newUrl;
};


export const getUrlByShortCode = (shortCode: string): UrlData | undefined => {
  const urls = getAllUrls();
  return urls.find(url => url.shortCode === shortCode);
};


export const recordClick = (shortCode: string): void => {
  let urls = getAllUrls();
  const urlIndex = urls.findIndex(url => url.shortCode === shortCode);

  if (urlIndex !== -1) {
    urls[urlIndex].clicks++;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(urls));
    logger.info('api', `Click recorded for shortcode: ${shortCode}`);
  } else {
    logger.warn('api', `Attempted to record click for non-existent shortcode: ${shortCode}`);
  }
};
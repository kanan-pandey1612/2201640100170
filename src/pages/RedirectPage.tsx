import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getUrlByShortCode, recordClick } from '../services/storage';
import { logger } from '../api/logger';
import { Typography, Box, CircularProgress } from '@mui/material';

const RedirectPage = () => {
  const { shortCode } = useParams<{ shortCode: string }>();
  const [message, setMessage] = useState('Redirecting...');

  useEffect(() => {
    if (shortCode) {
      const urlData = getUrlByShortCode(shortCode);
      
      if (urlData) {
        if (new Date(urlData.expiresAt) < new Date()) {
          logger.warn('page', `Attempted to access expired link: ${shortCode}`);
          setMessage('This link has expired.');
          return;
        }

        recordClick(shortCode);
        logger.info('page', `Redirecting ${shortCode} to ${urlData.originalUrl}`);
        window.location.href = urlData.originalUrl;
      } else {
        logger.error('page', `Shortcode not found: ${shortCode}`);
        setMessage('URL not found. This link may have been deleted or never existed.');
      }
    }
  }, [shortCode]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 10 }}>
      <CircularProgress sx={{ mb: 2 }} />
      <Typography variant="h6">{message}</Typography>
    </Box>
  );
};

export default RedirectPage;
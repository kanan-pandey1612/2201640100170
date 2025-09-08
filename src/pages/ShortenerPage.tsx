import React, { useState } from 'react';
import { TextField, Button, Box, Typography, Alert } from '@mui/material';
import { createShortUrl, UrlData } from '../services/storage';

const ShortenerPage = () => {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState<UrlData | null>(null);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResult(null);

    
    try {
      new URL(url);
    } catch (_) {
      setError('Invalid URL format. Please enter a valid URL.');
      return;
    }
    
    const newUrlData = createShortUrl(url);
    if (newUrlData) {
      setResult(newUrlData);
      setUrl('');
    } else {
      setError('This shortcode is already taken. Please try another.');
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Create a Short URL
      </Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
        <TextField
          label="Enter your long URL"
          variant="outlined"
          fullWidth
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
        />
        <Button type="submit" variant="contained" size="large">Shorten</Button>
      </Box>

      {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
      
      {result && (
        <Alert severity="success" sx={{ mt: 2 }}>
          <Typography>Success! Your short URL is:</Typography>
          <a href={`${window.location.origin}/${result.shortCode}`} target="_blank" rel="noopener noreferrer">
            {`${window.location.origin}/${result.shortCode}`}
          </a>
        </Alert>
      )}
    </Box>
  );
};

export default ShortenerPage;
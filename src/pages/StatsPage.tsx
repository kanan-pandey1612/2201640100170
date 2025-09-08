import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Paper,
  Link
} from '@mui/material';
import { getAllUrls, UrlData } from '../services/storage';
import { logger } from '../api/logger';

const StatsPage = () => {
  const [urls, setUrls] = useState<UrlData[]>([]);

  useEffect(() => {
    
    const allUrls = getAllUrls();
    setUrls(allUrls);
    logger.info('page', 'Statistics page viewed.');
  }, []);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        URL Statistics
      </Typography>
      {urls.length === 0 ? (
        <Typography>You haven't shortened any URLs yet.</Typography>
      ) : (
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="statistics table">
            <TableHead>
              <TableRow>
                <TableCell>Original URL</TableCell>
                <TableCell>Short URL</TableCell>
                <TableCell align="right">Clicks</TableCell>
                <TableCell>Created At</TableCell>
                <TableCell>Expires At</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {urls.map((url) => (
                <TableRow
                  key={url.id}
                  sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                >
                  <TableCell component="th" scope="row" sx={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    <Link href={url.originalUrl} target="_blank" rel="noopener">
                      {url.originalUrl}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <Link href={`/${url.shortCode}`} target="_blank" rel="noopener">
                      {`${window.location.host}/${url.shortCode}`}
                    </Link>
                  </TableCell>
                  <TableCell align="right">{url.clicks}</TableCell>
                  <TableCell>{new Date(url.createdAt).toLocaleString()}</TableCell>
                  <TableCell>{new Date(url.expiresAt).toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

export default StatsPage;
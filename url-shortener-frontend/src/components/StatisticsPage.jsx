import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  CircularProgress,
  Box,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Paper,
} from "@mui/material";
import { useParams } from "react-router-dom";
import axios from "axios";

const StatisticsPage = () => {
  const { shortcode } = useParams();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/shorturls/${shortcode}`
        );
        setStats(res.data);
      } catch (error) {
        console.error("Failed to fetch stats", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [shortcode]);

  if (loading) {
    return (
      <Container sx={{ mt: 5, textAlign: "center" }}>
        <CircularProgress />
      </Container>
    );
  }

  if (!stats) {
    return (
      <Container sx={{ mt: 5 }}>
        <Typography variant="h6">
          No data found for shortcode: {shortcode}
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        URL Statistics
      </Typography>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography>
          <strong>Shortcode:</strong> {shortcode}
        </Typography>
        <Typography>
          <strong>Original URL:</strong>{" "}
          <a href={stats.originalUrl} target="_blank" rel="noopener noreferrer">
            {stats.originalUrl}
          </a>
        </Typography>
        <Typography>
          <strong>Created At:</strong>{" "}
          {new Date(stats.createdAt).toLocaleString()}
        </Typography>
        <Typography>
          <strong>Expires At:</strong> {new Date(stats.expiry).toLocaleString()}
        </Typography>
        <Typography>
          <strong>Total Clicks:</strong> {stats.totalClicks}
        </Typography>
      </Paper>

      <Typography variant="h6">Click Details</Typography>
      {stats.clicks && stats.clicks.length > 0 ? (
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Timestamp</TableCell>
              <TableCell>Referrer</TableCell>
              <TableCell>Location</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {stats.clicks.map((click, index) => (
              <TableRow key={index}>
                <TableCell>
                  {new Date(click.timestamp).toLocaleString()}
                </TableCell>
                <TableCell>{click.referrer || "N/A"}</TableCell>
                <TableCell>{click.location || "Unknown"}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <Typography>No click data available yet.</Typography>
      )}
    </Container>
  );
};

export default StatisticsPage;

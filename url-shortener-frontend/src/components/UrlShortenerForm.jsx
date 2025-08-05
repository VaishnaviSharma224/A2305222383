import React, { useState } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  Grid,
  Paper,
  IconButton,
} from "@mui/material";
import { Delete as DeleteIcon } from "@mui/icons-material";
import axios from "axios";

const UrlShortenerForm = () => {
  const [inputs, setInputs] = useState([
    { url: "", validity: "", shortcode: "", result: null },
  ]);

  const handleChange = (index, field, value) => {
    const newInputs = [...inputs];
    newInputs[index][field] = value;
    setInputs(newInputs);
  };

  const handleAddField = () => {
    if (inputs.length < 5) {
      setInputs([
        ...inputs,
        { url: "", validity: "", shortcode: "", result: null },
      ]);
    }
  };

  const handleDeleteField = (index) => {
    const newInputs = [...inputs];
    newInputs.splice(index, 1);
    setInputs(newInputs);
  };

  const handleSubmit = async (index) => {
    const input = inputs[index];

    try {
      const response = await fetch("http://localhost:5000/shorturls", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          url: input.url,
          shortcode: input.shortcode, // optional
          validity: input.validity, // optional (in minutes)
        }),
      });

      const data = await response.json();

      if (response.ok) {
        const updatedInputs = [...inputs];
        updatedInputs[index].result = {
          shortLink: data.shortLink,
          expiry: data.expiry,
        };
        setInputs(updatedInputs);
      } else {
        alert(data.message || "Failed to shorten URL");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong. Try again.");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: "url('/8438412_1800.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Container maxWidth="md" sx={{ mt: 5 }}>
        <Typography
          variant="h4"
          gutterBottom
          align="center"
          sx={{
            fontWeight: "bold",
            fontSize: "2.8rem",
            color: "#fff",
            textShadow: "0 0 10px #0e024fff",
          }}
        >
          URL Shortener
        </Typography>

        {inputs.map((input, index) => (
          <Paper elevation={3} sx={{ p: 2, mb: 2 }} key={index}>
            <Grid
              container
              spacing={2}
              alignItems="center"
              sx={{
                backgroundColor: "rgba(255, 255, 255, 0.23)",
                borderRadius: 5,
                padding: 5,
              }}
            >
              <Grid item xs={11}>
                <TextField
                  label="Long URL"
                  fullWidth
                  required
                  value={input.url}
                  onChange={(e) => handleChange(index, "url", e.target.value)}
                />
              </Grid>

              <Grid item xs={6}>
                <TextField
                  label="Validity (minutes)"
                  fullWidth
                  type="number"
                  value={input.validity}
                  onChange={(e) =>
                    handleChange(index, "validity", e.target.value)
                  }
                />
              </Grid>

              <Grid item xs={6}>
                <TextField
                  label="Custom Shortcode (optional)"
                  fullWidth
                  value={input.shortcode}
                  onChange={(e) =>
                    handleChange(index, "shortcode", e.target.value)
                  }
                />
              </Grid>
              <Grid item xs={1}>
                {inputs.length > 1 && (
                  <IconButton
                    onClick={() => handleDeleteField(index)}
                    color="error"
                  >
                    <DeleteIcon />
                  </IconButton>
                )}
              </Grid>

              <Grid item xs={12}>
                <Box textAlign="center">
                  <Button
                    variant="contained"
                    onClick={() => handleSubmit(index)}
                  >
                    Shorten URL
                  </Button>
                </Box>
              </Grid>

              {input.result && (
                <Grid item xs={12}>
                  <Box mt={2}>
                    <Typography variant="body1">
                      <strong>Short Link:</strong>{" "}
                      <a
                        href={input.result.shortLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {input.result.shortLink}
                      </a>
                    </Typography>
                    <Typography variant="body2">
                      <strong>Expires at:</strong>{" "}
                      {new Date(input.result.expiry).toLocaleString()}
                    </Typography>
                  </Box>
                </Grid>
              )}
            </Grid>
          </Paper>
        ))}

        <Box textAlign="center">
          <Button
            variant="outlined"
            onClick={handleAddField}
            disabled={inputs.length >= 5}
            sx={{
              color: "white",
              borderColor: "white",
              backgroundColor: "rgba(31, 13, 95, 0.72)",
              "&:hover": {
                borderColor: "white",
                backgroundColor: "rgba(20, 9, 63, 0.91)",
              },
            }}
          >
            Add Another URL
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default UrlShortenerForm;

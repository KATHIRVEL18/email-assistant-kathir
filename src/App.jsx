import "./App.css";
import { useState } from "react";
import {
  Container,
  Typography,
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  CircularProgress,
  Paper,
  Snackbar,
  Alert,
  createTheme,
  ThemeProvider,
} from "@mui/material";
import axios from "axios";

// Custom theme based on the Color Hunt palette #213555, #3E5879, #D8C4B6, #F5EFE7
const elegantBlueTheme = createTheme({
  palette: {
    mode: "light",
    background: {
      default: "#F5EFE7",
      paper: "#D8C4B6",
    },
    primary: {
      main: "#3E5879",
      contrastText: "#F5EFE7",
    },
    secondary: {
      main: "#213555",
    },
    text: {
      primary: "#213555",
      secondary: "#3E5879",
    },
    error: {
      main: "#D32F2F",
    },
  },
  typography: {
    fontFamily: "'Poppins', 'Roboto', 'Helvetica', 'Arial', sans-serif",
    button: {
      textTransform: "none",
      fontWeight: "600",
      fontSize: "1rem",
    },
  },
});

function App() {
  const [emailContent, setEmailContent] = useState("");
  const [tone, setTone] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copySuccess, setCopySuccess] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    setResponse("");
    try {
      const resp = await axios.post(
        "http://localhost:8080/api/email/generate",
        {
          emailContent,
          tone,
        }
      );
      let formattedResponse =
        typeof resp.data === "string"
          ? resp.data.replace(/^Subject:.*\n/, "").trim()
          : JSON.stringify(resp.data);
      setResponse(formattedResponse);
    } catch (error) {
      setError("Failed to generate response, Please try again later.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const onCopyClick = () => {
    if (response) {
      navigator.clipboard.writeText(response);
      setCopySuccess(true);
    }
  };

  return (
    <ThemeProvider theme={elegantBlueTheme}>
      <Box
        sx={{
          minHeight: "100vh",
          backgroundColor: "background.default",
          py: 8,
          px: 3,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          fontSmoothing: "antialiased",
          WebkitFontSmoothing: "antialiased",
        }}
      >
        <Container
          maxWidth="sm"
          sx={{
            bgcolor: "background.paper",
            borderRadius: 4,
            boxShadow: "0 10px 30px rgba(62, 53, 85, 0.3)",
            p: 5,
            mt: 6,
            transition: "box-shadow 0.3s ease",
            "&:hover": {
              boxShadow: "0 15px 40px rgba(62, 53, 85, 0.5)",
            },
          }}
        >
          <Typography
            variant="h3"
            component="h1"
            gutterBottom
            fontWeight="700"
            color="primary"
            sx={{ textAlign: "center", mb: 5, letterSpacing: "0.05em" }}
          >
            Email Assistant
          </Typography>

          <Box sx={{ mb: 5 }}>
            <TextField
              fullWidth
              multiline
              rows={6}
              variant="filled"
              label="Original Email Content"
              placeholder="Paste email here"
              value={emailContent}
              onChange={(e) => setEmailContent(e.target.value)}
              disabled={loading}
              InputLabelProps={{ style: { color: "#3E5879", fontWeight: 600 } }}
              sx={{
                bgcolor: "#F5EFE7",
                borderRadius: 3,
                color: "text.primary",
                "& .MuiInputBase-input": {
                  fontSize: "1.05rem",
                  color: "#213555",
                },
                mb: 4,
                boxShadow: "inset 2px 2px 6px rgba(0,0,0,0.1)",
                transition: "background-color 0.3s ease",
                "&:hover": { bgcolor: "#E0D9CD" },
              }}
            />

            <FormControl fullWidth sx={{ mb: 4 }}>
              <InputLabel
                sx={{
                  color: "#3E5879",
                  fontWeight: 600,
                  letterSpacing: "0.03em",
                }}
              >
                Tone (Optional)
              </InputLabel>
              <Select
                value={tone}
                label="Tone (Optional)"
                onChange={(e) => setTone(e.target.value)}
                disabled={loading}
                sx={{
                  bgcolor: "#F5EFE7",
                  borderRadius: 3,
                  color: "#213555",
                  fontWeight: 600,
                  boxShadow: "inset 2px 2px 6px rgba(0,0,0,0.1)",
                  transition: "background-color 0.3s ease",
                  "&:hover": { bgcolor: "#E0D9CD" },
                }}
              >
                <MenuItem value="">None</MenuItem>
                <MenuItem value="professional">Professional</MenuItem>
                <MenuItem value="casual">Casual</MenuItem>
                <MenuItem value="friendly">Friendly</MenuItem>
              </Select>
            </FormControl>

            <Button
              variant="contained"
              size="large"
              onClick={handleSubmit}
              disabled={!emailContent || loading}
              fullWidth
              sx={{
                py: 1.75,
                fontWeight: 700,
                fontSize: "1.15rem",
                borderRadius: 3,
                bgcolor: "primary.main",
                color: "primary.contrastText",
                boxShadow: "0 6px 20px rgba(62, 88, 121, 0.4)",
                transition: "all 0.3s ease",
                "&:hover": {
                  bgcolor: "#324A7D",
                  boxShadow: "0 8px 30px rgba(50, 74, 125, 0.6)",
                },
                "&:disabled": {
                  bgcolor: "#A1B8CD",
                  boxShadow: "none",
                  cursor: "not-allowed",
                },
              }}
            >
              {loading ? (
                <CircularProgress size={28} color="inherit" />
              ) : (
                "Generate Response"
              )}
            </Button>
          </Box>

          {error && (
            <Alert
              severity="error"
              sx={{ mb: 4, fontWeight: 600, fontSize: "1rem" }}
              variant="filled"
            >
              {error}
            </Alert>
          )}

          {response && (
            <Paper
              elevation={6}
              sx={{
                p: 4,
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
                mb: 0,
                borderRadius: 3,
                backgroundColor: "#D8C4B6",
                color: "#213555",
                boxShadow: "0 6px 25px rgba(62, 53, 85, 0.3)",
              }}
            >
              <Typography
                variant="h6"
                gutterBottom
                color="secondary"
                fontWeight={700}
                sx={{ mb: 2, letterSpacing: "0.03em" }}
              >
                Generated Response:
              </Typography>
              <Typography sx={{ fontSize: "1rem", lineHeight: 1.6 }}>
                {response}
              </Typography>
              <Button
                variant="outlined"
                onClick={onCopyClick}
                sx={{
                  mt: 3,
                  color: "primary.main",
                  borderColor: "primary.main",
                  fontWeight: 600,
                  borderRadius: 3,
                  "&:hover": { backgroundColor: "rgba(62, 88, 121, 0.15)" },
                }}
              >
                Copy to Clipboard
              </Button>
            </Paper>
          )}

          <Snackbar
            open={copySuccess}
            autoHideDuration={3000}
            onClose={() => setCopySuccess(false)}
            anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
          >
            <Alert
              onClose={() => setCopySuccess(false)}
              severity="success"
              sx={{ width: "100%" }}
            >
              Copied to clipboard!
            </Alert>
          </Snackbar>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;

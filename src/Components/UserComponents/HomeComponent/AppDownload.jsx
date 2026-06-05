import React from "react";
import { Box, Typography, Stack, Container } from "@mui/material";
import PhoneInTalkIcon from "@mui/icons-material/PhoneInTalk";
import "./AppDownload.css";

export default function AppDownload() {
  return (
    <Box className="app-download-bar">
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          alignItems="center"
          spacing={4}
          style={{ padding: "2% 0" }}
        >
          {/* left side app */}
          <Stack direction="row" alignItems="center" spacing={2}>
            <Stack direction="row" spacing={2}>
              <a href="#appstore">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                  alt="App Store"
                  className="store-badge"
                />
              </a>
              <a href="#playstore">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Google Play"
                  className="store-badge"
                />
              </a>
            </Stack>

            <Box>
              <Typography variant="h6" className="main-text">
                قم بتنزيل تطبيقنا
              </Typography>
              <Typography variant="caption" className="sub-text">
                نزل التطبيق واحصل على -خصم 10%
              </Typography>
            </Box>
          </Stack>

          {/* right side  phone*/}
          <Stack direction="row" alignItems="center" spacing={2}>
            <Box className="phone-icon-wrapper">
              <PhoneInTalkIcon className="phone-icon" />
            </Box>
            <Box className="phone-content">
              <Typography variant="h6" className="phone-number">
                +91 289 87 21
              </Typography>
              <Typography variant="caption" className="sub-text">
                تواصل معنا للمساعدة على الرقم
              </Typography>
            </Box>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

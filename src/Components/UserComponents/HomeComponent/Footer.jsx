import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  Stack,
  IconButton,
  Divider,
} from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import "./Footer.css";

import AppDownload from "./AppDownload";

const Footer = () => {
  return (
    <>
      <AppDownload />
      <Box component="footer" className="custom-footer" dir="rtl">
        <Container maxWidth="lg">
          <Grid container spacing={4} justifyContent="space-between">
            {/* قسم روابط سريعة */}
            <Grid item xs={12} sm={4}>
              <Typography variant="h6" className="footer-title">
                روابط سريعة
              </Typography>
              <Stack spacing={2} className="footer-links">
                <Link href="#" underline="none">
                  سياسة الاستخدام
                </Link>
                <Link href="#" underline="none">
                  سياسة التبديل والارجاع
                </Link>
                <Link href="#" underline="none">
                  سياسة الخصوصية
                </Link>
              </Stack>
            </Grid>

            {/* قسم عن الشركة */}
            <Grid item xs={12} sm={4}>
              <Typography variant="h6" className="footer-title">
                عن الشركة
              </Typography>
              <Stack spacing={2} className="footer-links">
                <Link href="#" underline="none">
                  من نحن
                </Link>
                <Link href="#" underline="none">
                  تواصل معنا
                </Link>
              </Stack>
            </Grid>

            {/* قسم سوشال ميديا */}
            <Grid item xs={12} sm={4}>
              <Typography variant="h6" className="footer-title">
                سوشال ميديا
              </Typography>
              <Stack direction="row" spacing={1}>
                <IconButton
                  className="social-icon-btn facebook"
                  aria-label="facebook"
                >
                  <FacebookIcon />
                </IconButton>
                <IconButton
                  className="social-icon-btn instagram"
                  aria-label="instagram"
                >
                  <InstagramIcon />
                </IconButton>
              </Stack>
            </Grid>
          </Grid>

          <Divider sx={{ my: 3, backgroundColor: "#eafaf1" }} />

          {/* الجزء السفلي (الحقوق والدفع) */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems="center"
            spacing={2}
            className="footer-bottom"
          >
            <Typography variant="body2" fontWeight="bold">
              جميع الحقوق محفوظة خيرات © 2026
            </Typography>
            <Typography variant="body2" fontWeight="bold">
              الدفع عند الاستلام
            </Typography>
          </Stack>
        </Container>
      </Box>
    </>
  );
};

export default Footer;

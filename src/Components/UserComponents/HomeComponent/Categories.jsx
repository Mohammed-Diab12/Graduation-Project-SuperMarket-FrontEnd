import {
  Box,
  Grid,
  Card,
  CardMedia,
  Typography,
  Container,
} from "@mui/material";
import "./Categories.css";
import { Link } from "react-router";

const categoriesData = [
  {
    id: 3,
    title: "الخضار والفواكه",
    image:
      "https://images.unsplash.com/photo-1610348725531-843dff563e2c?q=80&w=2070",
  },
  {
    id: 4,
    title: "اللحوم والدواجن",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIlpCYUmldPJqYe4NyZ9_nK3fWPANhLtuW0g&s",
  },
  {
    id: 5,
    title: "الأسماك والمأكولات البحرية",
    image:
      "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?q=80&w=1974",
  },
  {
    id: 6,
    title: "المجمدات",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdTVMvtkXw8wXx3iyDfCMcoyZp3DrczP-G_w&s",
  },
  {
    id: 7,
    title: "منتجات الألبان",
    image:
      "https://static.srpcdigital.com/styles/1037xauto/public/2021/09/23/1632394348146624000.jpg.webp",
  },
  {
    id: 8,
    title: "الخبز والمخبوزات",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2072",
  },
  {
    id: 9,
    title: "التموينات الأساسية",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRE-DD1s1lAbOJAOR9UZ-JMq_2KkRaniMuY2A&s",
  },
  {
    id: 10,
    title: "المعلبات",
    image:
      "https://cdn.lebanon24.com/uploadImages/DocumentImages/Doc-P-552891-636848666024566024.jpg",
  },
  {
    id: 11,
    title: "المشروبات",
    image:
      "https://images.unsplash.com/photo-1613478223719-2ab802602423?q=80&w=1974",
  },
  {
    id: 12,
    title: "الحلويات والمقرمشات",
    image:
      "https://rieckermann.com/wp-content/uploads/2020/06/food-processing-confectionery-chocolate-863x444px.jpg",
  },
  {
    id: 13,
    title: "العناية الشخصية",
    image:
      "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?q=80&w=1974",
  },
];

export default function Categories() {
  return (
    <Container maxWidth="xl" sx={{ direction: "rtl" }}>
      <Typography variant="h4" fontWeight="900" gutterBottom align="right">
        الاقسام
      </Typography>

      <Grid container spacing={3}>
        <Card className="category-card">
          <Box className="image-wrapper">
            <CardMedia
              component="img"
              image="https://cdn.arabsstock.com/uploads/vectors/26790/the-best-offers-advertising-designs-preview-26790.webp"
              alt="قسم العروض"
              className="category-image"
            />
            {/* Green Label Overlay */}
            <Box className="label-overlay">
              <Typography variant="caption" className="label-text">
                قسم العروض
              </Typography>
            </Box>
          </Box>
        </Card>

        <Card className="category-card">
          <Box className="image-wrapper">
            <CardMedia
              component="img"
              image="https://cdn.arabsstock.com/uploads/vectors/26790/the-best-offers-advertising-designs-preview-26790.webp"
              alt="منتجات جديدة"
              className="category-image"
            />
            {/* Green Label Overlay */}
            <Box className="label-overlay">
              <Typography variant="caption" className="label-text">
                منتجات جديدة
              </Typography>
            </Box>
          </Box>
        </Card>
        {categoriesData.map((item) => (
          <Grid xs={6} sm={4} md={2} key={item.id}>
            <Link to={`/${item.id}`}>
              <Card className="category-card">
                {/* Image Container */}
                <Box className="image-wrapper">
                  <CardMedia
                    component="img"
                    image={item.image}
                    alt={item.title}
                    className="category-image"
                  />
                  {/* Green Label Overlay */}
                  <Box className="label-overlay">
                    <Typography variant="caption" className="label-text">
                      {item.title}
                    </Typography>
                  </Box>
                </Box>
              </Card>
            </Link>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

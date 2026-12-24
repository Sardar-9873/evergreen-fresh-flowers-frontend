import {
  Box,
  Container,
  Typography,
  Grid,
} from '@mui/material';

import LocalFloristOutlinedIcon from '@mui/icons-material/LocalFloristOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import CardGiftcardOutlinedIcon from '@mui/icons-material/CardGiftcardOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';

import styles from './WhyChooseUs.module.css';

const features = [
  {
    icon: <LocalFloristOutlinedIcon />,
    title: 'Fresh & Beautiful Flowers',
    description:
      'Beautiful floral arrangements made with fresh and carefully selected flowers.',
  },
  {
    icon: <FavoriteBorderOutlinedIcon />,
    title: 'Handcrafted with Love',
    description:
      'Every arrangement is thoughtfully designed with care and attention to detail.',
  },
  {
    icon: <CardGiftcardOutlinedIcon />,
    title: 'Perfect Gifts for Every Occasion',
    description:
      'Make birthdays, celebrations and special moments more memorable.',
  },
  {
    icon: <LocalShippingOutlinedIcon />,
    title: 'Thoughtful Flower Delivery',
    description:
      'We make it easier to send beautiful flowers to the people you love.',
  },
];

export default function WhyChooseUs() {
  return (
    <Box className={styles.section}>
      <Container maxWidth="lg">
        <Box className={styles.heading}>
          <Typography className={styles.eyebrow}>
            THE EVER GREEN EXPERIENCE
          </Typography>

          <Typography component="h2" className={styles.title}>
            Why Choose Ever Green?
          </Typography>

          <Typography className={styles.subtitle}>
            More than flowers, we bring beauty and thoughtful moments
            to every occasion.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {features.map((feature, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
              <Box className={styles.featureCard}>
                <Box className={styles.iconBox}>
                  {feature.icon}
                </Box>

                <Typography className={styles.featureTitle}>
                  {feature.title}
                </Typography>

                <Typography className={styles.description}>
                  {feature.description}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

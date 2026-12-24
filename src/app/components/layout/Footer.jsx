'use client';

import Link from 'next/link';
import Image from 'next/image';

import {
  Box,
  Container,
  Typography,
  Grid,
  IconButton,
} from '@mui/material';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';

import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import FacebookIcon from '@mui/icons-material/Facebook';

import styles from './Footer.module.css';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Shop Flowers', href: '/shop' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact Us', href: '/contact' },
];

const categories = [
  { label: 'Bouquets', href: '/shop?category=bouquets' },
  { label: 'Flower Boxes', href: '/shop?category=flower-boxes' },
  { label: 'Room Décor', href: '/shop?category=room-decors' },
  { label: 'Hand Baskets', href: '/shop?category=flower-baskets' },
  { label: 'Floral Wristbands', href: '/shop?category=floral-wristbands' },
  { label: 'Car Décor', href: '/shop?category=car-decors' },
  { label: 'Flower Garlands', href: '/shop?category=flower-garlands' },
  { label: 'Fresh Flowers', href: '/shop?category=fresh-flowers' },
];

const socialLinks = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/touqeer7109?lqvp=MWxjNmxkMWZmc2kxNw==',
    icon: <InstagramIcon />,
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@flower-m6g3j/shorts',
    icon: <YouTubeIcon />,
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61563805539661',
    icon: <FacebookIcon />,
  },
];

export default function Footer() {
  return (
    <Box component="footer" className={styles.footer}>
      <Container maxWidth="lg">
        <Grid container spacing={5}>
          <Grid size={{ xs: 12, md: 3 }}>
            <Link href="/" className={styles.brand}>
              <Image
                src="/images/evergreen-leaf-emblem.png"
                alt="Ever Green Flowers"
                width={48}
                height={48}
              />

              <Typography className={styles.brandName}>
                Ever Green<span>.</span>
              </Typography>
            </Link>

            <Typography className={styles.description}>
              Bringing nature's beauty into every moment with
              thoughtfully arranged fresh flowers and gifts.
            </Typography>

            <Box className={styles.socialLinks}>
              {socialLinks.map((social) => (
                <IconButton
                  key={social.label}
                  component="a"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={styles.socialIcon}
                >
                  {social.icon}
                </IconButton>
              ))}
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 2 }}>
            <Typography className={styles.heading}>
              Quick Links
            </Typography>

            {quickLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={styles.link}
              >
                {link.label}
              </Link>
            ))}
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography className={styles.heading}>
              Our Categories
            </Typography>

            {categories.map((category) => (
              <Link
                key={category.label}
                href={category.href}
                className={styles.link}
              >
                {category.label}
              </Link>
            ))}
          </Grid>


          <Grid size={{ xs: 12, md: 4 }}>
            <Typography className={styles.heading}>
              Get In Touch
            </Typography>

            <Box className={styles.contactItem}>
              <LocationOnOutlinedIcon />
              <Typography>
                Street No. 12, Badar Commercial,
                DHA Phase 5, Karachi, Pakistan
              </Typography>
            </Box>

            <Box className={styles.contactItem}>
              <PhoneOutlinedIcon />
              <Typography>
                <a href="tel:+923432766245">
                  +92 343 2766245
                </a>
              </Typography>
            </Box>

            <Box className={styles.contactItem}>
              <PhoneOutlinedIcon />
              <Typography>
                <a href="tel:+923092140471">
                  +92 309 2140471
                </a>
              </Typography>
            </Box>

            <Box className={styles.contactItem}>
              <EmailOutlinedIcon />
              <Typography>
                <a href="mailto:touqeerahmedahmed190@gmail.com">
                  touqeerahmedahmed190@gmail.com
                </a>
              </Typography>
            </Box>
          </Grid>
        </Grid>

        <Box className={styles.bottom}>
          <Typography>
            © 2027 Ever Green Fresh Flowers.
            All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

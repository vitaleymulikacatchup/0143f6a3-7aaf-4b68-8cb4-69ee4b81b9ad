"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import { Flower2, Sparkles, Leaf, Heart, Truck, Gift, Package, Star, Mail } from 'lucide-react';

export default function HomePage() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="compact"
      sizing="largeSmallSizeMediumTitles"
      background="floatingGradient"
      cardStyle="gradient-radial"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="layered"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="Kiorok"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "About", id: "about" },
            { name: "Products", id: "products" },
            { name: "Services", id: "features" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Book Now",            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroCentered
          title="Celebrate Every Moment with Kiorok Flowers"
          description="Handcrafted floral arrangements for your most cherished occasions. From weddings to corporate events, we bring beauty and elegance to every celebration."
          background={{ variant: "downward-rays-static" }}
          avatars={[
            { src: "https://img.b2bpic.net/free-photo/mixed-flower-bouquet-wooden-table_114579-2256.jpg", alt: "Beautiful floral arrangement" }
          ]}
          avatarText="Trusted by 500+ satisfied customers"
          buttons={[
            { text: "Explore Collections", href: "products" },
            { text: "Request a Consultation", href: "contact" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="about" data-section="about">
        <MetricSplitMediaAbout
          tag="Our Story"
          tagIcon={Flower2}
          title="Artistry Meets Nature at Kiorok"
          description="Since 2015, Kiorok has been at the heart of floral excellence. We believe every flower tells a story, and every arrangement is an opportunity to create unforgettable memories. Our expert florists combine traditional techniques with contemporary design to craft stunning arrangements that celebrate life's most important moments."
          metrics={[
            { value: "500+", title: "Happy Customers Annually" },
            { value: "10+", title: "Years of Floral Excellence" }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/medium-shot-smiley-woman-with-flowers_23-2149247537.jpg"
          imageAlt="Kiorok flowers studio interior"
          useInvertedBackground={false}
          mediaAnimation="slide-up"
          metricsAnimation="slide-up"
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardOne
          title="Our Collections"
          description="Discover our signature collections, each meticulously curated to bring joy and elegance to your special moments."
          tag="Premium Selection"
          tagIcon={Sparkles}
          products={[
            {
              id: "1",              name: "Romantic Rose Garden",              price: "$75",              imageSrc: "https://img.b2bpic.net/free-photo/vase-flower_74190-1525.jpg",              imageAlt: "Romantic rose garden bouquet"
            },
            {
              id: "2",              name: "Seasonal Mixed Harmony",              price: "$65",              imageSrc: "https://img.b2bpic.net/free-photo/flowers-from-home-garden-vase-white-background_169016-36807.jpg",              imageAlt: "Seasonal mixed flower arrangement"
            },
            {
              id: "3",              name: "Modern Minimalist",              price: "$55",              imageSrc: "https://img.b2bpic.net/free-photo/delicate-bouquet-spring-flowers-vase-windowsill_169016-28349.jpg",              imageAlt: "Modern minimalist flower arrangement"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          carouselMode="buttons"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureBorderGlow
          title="Why Choose Kiorok Services"
          description="Premium floral services designed to exceed your expectations at every turn"
          tag="Services"
          tagIcon={Sparkles}
          features={[
            {
              icon: Leaf,
              title: "Premium Quality Flowers",              description: "We source only the freshest, most vibrant flowers from trusted growers to ensure longevity and beauty."
            },
            {
              icon: Heart,
              title: "Custom Arrangements",              description: "Work with our expert florists to create bespoke arrangements that perfectly match your vision and style."
            },
            {
              icon: Truck,
              title: "Fast Delivery",              description: "Same-day delivery available for orders placed before 2 PM. We ensure your arrangements arrive fresh and pristine."
            },
            {
              icon: Gift,
              title: "Event Planning",              description: "From intimate gatherings to grand celebrations, we provide comprehensive floral design for all occasions."
            },
            {
              icon: Package,
              title: "Subscription Service",              description: "Get fresh flowers delivered to your door weekly. Perfect for homes and offices seeking continuous beauty."
            },
            {
              icon: Star,
              title: "Seasonal Specials",              description: "Enjoy exclusive seasonal collections and limited-edition arrangements throughout the year."
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          carouselMode="buttons"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFifteen
          testimonial="Kiorok transformed my wedding day with the most stunning floral arrangements I've ever seen. Every detail was perfect, and the team was incredibly professional and attentive throughout the entire process. I couldn't have asked for better!"
          rating={5}
          author="Emma Richardson, Wedding Planner"
          avatars={[
            { src: "https://img.b2bpic.net/free-photo/close-up-good-looking-smiling-friendly-female-trainee-ready-tackle-assignments-smiling-broadly-feeling-lucky-day-work-self-assured-encouraged-achieve-success-goal-white-wall_176420-35567.jpg", alt: "Emma Richardson" },
            { src: "https://img.b2bpic.net/free-photo/young-beautiful-woman-smiling-posing-purple-wall_176420-2851.jpg", alt: "John Smith" },
            { src: "https://img.b2bpic.net/free-photo/portrait-smiley-woman_23-2149022644.jpg", alt: "Sarah Johnson" },
            { src: "https://img.b2bpic.net/free-photo/blonde-businesswoman-portrait-with-copy-space_1194-633470.jpg", alt: "Michael Davis" }
          ]}
          useInvertedBackground={true}
          ratingAnimation="slide-up"
          avatarsAnimation="slide-up"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCTA
          tag="Get in Touch"
          tagIcon={Mail}
          title="Ready to Bring Color to Your Life?"
          description="Let Kiorok create the perfect floral arrangement for your special occasion. Our team is here to help you every step of the way."
          buttons={[
            { text: "Schedule Consultation", href: "https://example.com/booking" },
            { text: "Call Us Today", href: "tel:+1-555-123-4567" }
          ]}
          background={{ variant: "plain" }}
          useInvertedBackground={false}
          buttonAnimation="slide-up"
        />
      </div>

      <FooterBaseReveal
        columns={[
          {
            title: "Company",            items: [
              { label: "About Us", href: "about" },
              { label: "Our Services", href: "features" },
              { label: "Collections", href: "products" }
            ]
          },
          {
            title: "Support",            items: [
              { label: "Contact Us", href: "contact" },
              { label: "FAQ", href: "https://example.com/faq" },
              { label: "Delivery Info", href: "https://example.com/delivery" }
            ]
          },
          {
            title: "Connect",            items: [
              { label: "Instagram", href: "https://instagram.com/kiorok" },
              { label: "Facebook", href: "https://facebook.com/kiorok" },
              { label: "Newsletter", href: "https://example.com/newsletter" }
            ]
          }
        ]}
        copyrightText="© 2025 Kiorok Flowers Studio. All rights reserved."
      />
    </ThemeProvider>
  );
}
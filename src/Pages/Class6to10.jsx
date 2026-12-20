import React from "react";
import { Helmet } from "react-helmet-async";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import Class6to10Content from "../Components/Class6to10Content";
import TrustedSection from "../Components/TrustedSection";
import Testimonials from "../Components/Testimonials";
import ExploreLinks from "../Components/ExploreLinks";

export default function Class6to10() {
  return (
    <>
      <Helmet>
        {/* Title & Description */}
        <title>Foundation Courses (Class 6–10) | Team Excellent Institute</title>
        <meta
          name="description"
          content="Team Excellent offers foundation courses for Class 6 to 10 students, focusing on building strong concepts in Math, Science, and logical reasoning to prepare for JEE, NEET, and Olympiads."
        />

        {/* Keywords */}
        <meta
          name="keywords"
          content="foundation courses Patna, Team Excellent, Class 6 coaching, Class 7 coaching, Class 8 coaching, Class 9 coaching, Class 10 coaching, early IIT JEE preparation, early NEET preparation, school foundation program, Olympiad coaching Bihar"
        />

        {/* Open Graph */}
        <meta
          property="og:title"
          content="Foundation Courses (Class 6–10) | Team Excellent Institute"
        />
        <meta
          property="og:description"
          content="Strong foundations for Class 6 to 10 with expert faculty and personalized mentoring. Preparing students early for JEE, NEET, and Olympiads."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://teamexcellentcareerinstitute.in/class-6-to-10"
        />
        <link rel="canonical" href="https://teamexcellentcareerinstitute.in/class-6-to-10" />
        <meta
          property="og:image"
          content="https://teamexcellentcareerinstitute.in/logo192.png"
        />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Foundation Courses (Class 6–10) | Team Excellent Institute"
        />
        <meta
          name="twitter:description"
          content="Enroll in Team Excellent’s foundation courses for Class 6 to 10 to build strong concepts for future success in JEE & NEET."
        />
        <meta
          name="twitter:image"
          content="https://teamexcellentcareerinstitute.in/logo192.png"
        />

        {/* EducationalOrganization & LocalBusiness Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["LocalBusiness", "EducationalOrganization", "School", "ProfessionalService", "Organization"],
            "@id": "https://teamexcellentcareerinstitute.in/#organization",
            "name": "Team Excellent Career Institute",
            "alternateName": "Team Excellent Coaching Institute Patna",
            "url": "https://teamexcellentcareerinstitute.in",
            "logo": "https://teamexcellentcareerinstitute.in/logo192.png",
            "image": "https://teamexcellentcareerinstitute.in/logo192.png",
            "description": "Team Excellent Career Institute is a premier coaching institute in Patna, Bihar, providing IIT-JEE, NEET, and foundation preparation programs (Class 6-10) for students aiming for engineering and medical entrance exams.",
            "telephone": "+91-9942000371",
            "email": "teamexcellentpatna@gmail.com",
            "hasMap": "https://www.google.com/maps?cid=16308605353139354202",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Near NMCH College, Bajar Samiti, New Kunj Colony, Saketpuri",
              "addressLocality": "Patna",
              "addressRegion": "Bihar",
              "postalCode": "800016",
              "addressCountry": "IN"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": "25.603192",
              "longitude": "85.174559"
            }
          })}
        </script>

        {/* Course, CourseInstance, and Offer Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Course",
            "name": "School Foundation Program (Class 6-10)",
            "description": "Comprehensive foundation program for students in Class 6 to 10, focusing on building strong concepts in Math, Science, and logical reasoning for school excellence and future competitive exams like JEE/NEET.",
            "provider": {
              "@type": "EducationalOrganization",
              "name": "Team Excellent Career Institute",
              "url": "https://teamexcellentcareerinstitute.in/"
            },
            "hasCourseInstance": [
              { "@type": "CourseInstance", "name": "Class 6 Foundation Batch", "courseMode": "Offline Classroom" },
              { "@type": "CourseInstance", "name": "Class 7 Foundation Batch", "courseMode": "Offline Classroom" },
              { "@type": "CourseInstance", "name": "Class 8 Foundation Batch", "courseMode": "Offline Classroom" },
              { "@type": "CourseInstance", "name": "Class 9 Pre-Foundation Batch", "courseMode": "Offline Classroom" },
              { "@type": "CourseInstance", "name": "Class 10 Foundation & Olympiad Batch", "courseMode": "Offline Classroom" }
            ],
            "offers": {
              "@type": "Offer",
              "category": "Scholarship Available up to 100% via TE-MAT Exam",
              "priceCurrency": "INR",
              "availability": "https://schema.org/InStock"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.8",
              "reviewCount": "150"
            }
          })}
        </script>

        {/* BreadcrumbList Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://teamexcellentcareerinstitute.in/"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Foundation Courses Class 6-10",
                "item": "https://teamexcellentcareerinstitute.in/class-6-to-10"
              }
            ]
          })}
        </script>

        {/* FAQPage Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Why should students join foundation courses in Class 6 to 10?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Early foundation courses build analytical problem-solving skills, remove exam fear in Mathematics and Science, and create a solid base for future competitive exams like JEE, NEET, NTSE, and Olympiads."
                }
              },
              {
                "@type": "Question",
                "name": "Does the foundation course cover the school board syllabus?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes, our foundation batches fully cover the school syllabus (CBSE, ICSE, and State Board) ensuring top school grades while teaching advanced concepts for competitive exams."
                }
              },
              {
                "@type": "Question",
                "name": "What subjects are taught in Class 6-10 foundation courses?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "The curriculum includes Physics, Chemistry, Biology, Mathematics, and Mental Ability (Logical Reasoning)."
                }
              },
              {
                "@type": "Question",
                "name": "Are scholarships available for junior students?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes, Class 6 to 10 students can appear for the TE-MAT examination to win scholarships up to 100% on their tuition fees."
                }
              }
            ]
          })}
        </script>
      </Helmet>

      <Navbar />
      <main id="main-content">
        <Class6to10Content />
        <TrustedSection />
        <Testimonials />
        <ExploreLinks />
      </main>
      <Footer />
    </>
  );
}

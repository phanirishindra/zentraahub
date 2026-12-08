import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  Target,
  Users,
  Zap,
  Award,
  ArrowRight,
  Lightbulb,
  TrendingUp,
  HeartHandshake,
  ShieldCheck,
  Code,
  Settings,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { OptimizedImage } from "@/components/OptimizedImage";
import bghome from "@/assets/bgabout.jpg?w=1600&format=webp&quality=80";
import bgbanner from "@/assets/aboutcta.jpg?w=1280&format=webp&quality=80";
import teamMember2 from "@/assets/about.jpg?w=960&format=webp&quality=78";
import intelrecon from "@/assets/intelrecon.png?w=640&format=webp&quality=78";
import medintel from "@/assets/med-1111.png?w=640&format=webp&quality=78";
import zedintel from "@/assets/intel-1111.png?w=640&format=webp&quality=78";
import tech from "@/assets/tech-1111.png?w=640&format=webp&quality=78";
import intelxform from "@/assets/intelx.png?w=640&format=webp&quality=78";
import zentraaLogo from "@/assets/text.png";
import zentraaLogo1 from "@/assets/text1.png";

interface Value {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

const About: React.FC = () => {
  // --- Scroll animation setup ---
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove(
              "translate-y-4",
              "opacity-0",
              "translate-x-10",
              "-translate-x-10"
            );
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document
      .querySelectorAll(".animate-on-scroll")
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // --- Core Values ---
  const values: Value[] = [
    {
      icon: Lightbulb,
      title: "Strategic Innovation",
      description:
        "We don't just build; we strategize, leveraging emerging tech to create future-proof solutions for our clients.",
    },
    {
      icon: TrendingUp,
      title: "Impactful Results",
      description:
        "Our focus is on tangible business outcomes, ensuring every project drives measurable growth and efficiency.",
    },
    {
      icon: HeartHandshake,
      title: "Client Partnership",
      description:
        "We work as an extension of your team, fostering deep trust and collaborative transparency from concept to launch.",
    },
    {
      icon: ShieldCheck,
      title: "Uncompromising Quality",
      description:
        "We commit to the highest standards of engineering and security, delivering reliable and resilient products.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* 🏔 HERO SECTION */}
      <section
        className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bghome})` }}
      >
        <div className="absolute inset-0 bg-background/80 dark:bg-background/80" />
        <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')]"></div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10 py-32">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground opacity-0 animate-[fadeInUp_0.8s_ease-out_0.2s_forwards] flex items-center justify-center gap-2">
              About
              <img
                src={zentraaLogo}
                alt="Zentraa Logo"
                className="h-12 inline-block align-middle"
              />
            </h1>
            <p className="text-xl text-muted-foreground opacity-0 animate-[fadeInUp_0.8s_ease-out_0.4s_forwards]">
              Empowering businesses through innovative technology solutions and
              strategic consulting
            </p>
          </div>
        </div>
      </section>

      {/* 🎯 MISSION SECTION */}
      <section className="py-24 bg-background">
  <div className="container mx-auto px-4 lg:px-8">
    <motion.div
      className="max-w-6xl mx-auto space-y-16"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      {/* Our Mission */}
      <motion.div
        className="space-y-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
      >
        <h2 className="text-4xl font-bold text-foreground">Our Mission</h2>
        <p className="text-lg text-muted-foreground leading-relaxed">
          At{""}
          <img
            src={zentraaLogo1}
            alt="Zentraa"
            className="h-6 inline mx-2 align-text-bottom"
          />{""}
          we're on a mission to transform businesses through{" "}
          <strong>strategic technology consulting</strong> and world-class
          product engineering. We combine deep technical expertise with
          business acumen to deliver solutions that exceed expectations.
        </p>
      </motion.div>

      {/* Who We Are */}
      <motion.div
        className="space-y-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.7 }}
      >
        <h2 className="text-4xl font-bold text-foreground">Who We Are</h2>
        <p className="text-lg text-muted-foreground leading-relaxed">
          We are a team of passionate technologists, strategists, and
          innovators dedicated to helping organizations navigate their
          digital transformation journey. With years of experience across
          multiple industries, we bring a unique blend of technical
          prowess and strategic thinking to every engagement.
        </p>
      </motion.div>
    </motion.div>
  </div>
</section>
      {/* ⚙️ APPROACH SECTION */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-4xl mx-auto mb-16 animate-on-scroll">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-card-foreground">
                Our Approach & Technology
              </h2>
              <p className="text-xl text-muted-foreground">
                Merging proven methodologies with a modern, future-ready tech
                stack.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              {[
                {
                  title: "Agile Delivery",
                  icon: Code,
                  description:
                    "We adopt a highly iterative and collaborative Agile methodology to deliver working software faster, adapting seamlessly to changing requirements.",
                },
                {
                  title: "Cloud-Native Focus",
                  icon: Settings,
                  description:
                    "Building for scale and resilience using modern cloud services (AWS, Azure, Google Cloud).",
                },
                {
                  title: "Outcome-Centric",
                  icon: Target,
                  description:
                    "Every decision is backed by data. We validate features and strategy to ensure technology meets business goals.",
                },
              ].map((phase, index) => (
                <div
                  key={index}
                  className="animate-on-scroll space-y-4 p-6 border-l-4 border-primary/70 bg-background rounded-lg translate-y-4 opacity-0 transition-all duration-700"
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="flex items-center space-x-3">
                    <phase.icon className="h-8 w-8 text-primary" />
                    <h3 className="text-2xl font-semibold text-foreground">
                      {phase.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground">{phase.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 text-center">
          
          {/* Projects Delivered */}
          <motion.div
            className="space-y-2"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-5xl font-bold text-[#05b6d1]">500+</h3>
            <p className="text-muted-foreground text-lg">Projects Delivered</p>
          </motion.div>

          {/* Years Experience */}
          <motion.div
            className="space-y-2"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-5xl font-bold text-[#05b6d1]">40+</h3>
            <p className="text-muted-foreground text-lg">Years Experience</p>
          </motion.div>
        </div>
      </div>
    </section>

      {/* 🌐 SERVICES CTA */}
      <section className="py-24 bg-gray-50 dark:bg-background">
  <div className="container mx-auto px-4 lg:px-8">

    {/* ✅ Responsive Grid — 3 cards top row, 2 centered bottom row */}
    <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-6">
      
      {[
        {
          title: "MedIntel™",
          description:
            "Transforms healthcare through innovative digital solutions, empowering smarter decisions, better patient care, and operational excellence.",
          image: medintel,
          link: "/healthcare",
        },
        {
          title: "IntelZen™",
          description:
            "Transforms facility operations with AI-driven issue management, enabling seamless coordination across teams and properties.",
          image: zedintel,
          link: "/human-experience",
        },
        {
          title: "Tech Consulting",
          description:
            "Accelerates digital transformation through strategic technology consulting, cloud innovation, AI integration, and scalable enterprise solutions.",
          image: tech,
          link: "/tech-consulting",
        },
        {
          title: "IntelRecon™",
          description:
            "Advanced intelligence and data analysis platform that enables organizations to collect, analyze, and visualize critical data for smarter decisions.",
          image: intelrecon,
          link: "/intelrecon",
        },
        {
          title: "IntelXform™",
          description:
            "AI-powered source-to-target data mapping and transformation platform that reduces manual effort and accelerates governed interface onboarding.",
          image: intelxform,
          link: "/intelxform",
        },
      ].map((service, index) => (
        
        <div
          key={index}
          className={`group flex flex-col justify-between rounded-3xl shadow-md hover:shadow-2xl transition-all duration-500 bg-white dark:bg-card overflow-hidden lg:col-span-2${
            index === 3 ? " lg:col-start-2" : index === 4 ? " lg:col-start-4" : ""
          }`}
        >
          
          {/* Image */}
          <div className="h-52 overflow-hidden">
            <OptimizedImage
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          {/* Content */}
          <div className="p-6 flex flex-col flex-grow text-center">
            <h3 className="text-xl font-semibold mb-2">
              {service.title}
            </h3>

            <p className="text-sm text-muted-foreground mb-4 flex-grow">
              {service.description}
            </p>

            {/* Button */}
            {service.link.startsWith("http") ? (
              <a href={service.link} target="_blank" rel="noopener noreferrer">
                <button className="mt-auto px-5 py-2 rounded-full bg-primary text-white hover:bg-primary/90 transition">
                  Explore
                </button>
              </a>
            ) : (
              <Link to={service.link}>
                <button className="mt-auto px-5 py-2 rounded-full bg-primary text-white hover:bg-primary/90 transition">
                  Explore
                </button>
              </Link>
            )}
          </div>

        </div>
      ))}
    </div>

  </div>
</section>
     

      {/* 🚀 CTA SECTION */}
      <section
        className="py-24 relative overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bgbanner})` }}
      >
        <div className="absolute inset-0 bg-background/90 dark:bg-background/80" />
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,...')]" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Ready to start your digital journey?
            </h2>
            <p className="text-xl text-muted-foreground">
              Contact us today for a strategic consultation.
            </p>
            <br />
            <Link to="/contact">
              <Button
                size="lg"
                className="shadow-lg text-white hover:text-black dark:text-black hover:dark:text-white"
              >
                Schedule a Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;

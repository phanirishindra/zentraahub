import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Globe, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { OptimizedImage } from "@/components/OptimizedImage";
import { LazyBackground } from "@/components/LazyBackground";
import { usePreloadImages } from "@/hooks/usePreloadImages";
// Images — compressed to WebP at build time via vite-imagetools
import bghome from "@/assets/homebg.png";
import bgbanner from "@/assets/bgbanner.jpg?w=1280&format=webp&quality=80";
import bg from "@/assets/web2.webp";
import intelrecon from "@/assets/intelrecon.png?w=960&format=webp&quality=78";
import whypart from "@/assets/index.jpg?w=1600&format=webp&quality=78";
import logoDark from "@/assets/dark1.png";
import medintel from "@/assets/med-1111.png?w=640&format=webp&quality=78";
import zedintel from "@/assets/intel-1111.png?w=640&format=webp&quality=78";
import tech from "@/assets/tech-1111.png?w=640&format=webp&quality=78";
import intelxform from "@/assets/intelx.png?w=640&format=webp&quality=78";

const Index = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const isReady = usePreloadImages([bghome, bg, logoDark], 400);

  useEffect(() => {
    if (!isReady) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("translate-y-4", "opacity-0");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".animate-on-scroll").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [isReady]);

  const whyChooseUs = [
    { icon: Lightbulb, title: "Innovation Focus", description: "We are committed to leveraging the latest technologies to give you a competitive edge." },
    { icon: Globe, title: "Global Expertise", description: "Our diverse team brings a wealth of experience from various international markets." },
    { icon: CheckCircle2, title: "Measurable Results", description: "We prioritize solutions that deliver clear, quantifiable business impact and ROI." },
  ];

  // Loading screen — dismisses once critical assets are ready (max 400ms)
  if (!isReady) {
    return (
      <div
        className="fixed inset-0 flex flex-col items-center justify-center bg-background z-[9999]"
      >
        <div className="relative z-10 flex flex-col items-center justify-center gap-3">
          <div className="w-20 h-20 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4 md:mb-0 md:mr-4" />
          <OptimizedImage src={logoDark} alt="Zentraa Logo" priority className="w-45 h-30" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat transition-all duration-700"
        style={{
          backgroundImage: `url(${bghome})`,
        }}
      >
        {/* 🩵 Overlay for light & dark mode balance */}
        <div className="absolute inset-0 bg-white/70 dark:bg-background/80 backdrop-blur-sm transition-all duration-700" />

        {/* ✨ Subtle pattern overlay for texture */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,...')] opacity-10 mix-blend-overlay" />

        {/* 🌟 Content container */}
        <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center text-foreground">
          <div className="max-w-4xl mx-auto space-y-8 animate-on-scroll">
            <h1
              className="
                text-4xl sm:text-5xl md:text-6xl lg:text-7xl 
                font-extrabold tracking-tight leading-tight
                text-gray-800 dark:text-white drop-shadow-sm
              "
            >
              Transforming Ideas Into{" "}
              <span className="text-primary drop-shadow-md">
                Digital Excellence
              </span>
            </h1>

            <p
              className="
                text-lg sm:text-xl md:text-2xl 
                text-gray-600 dark:text-gray-300
                max-w-2xl mx-auto leading-relaxed
              "
            >
              Strategic technology consulting and product engineering that drives
              innovation and delivers measurable results.
            </p>

            {/* 🎯 CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
              <Link to="/contact">
                <Button
                  size="lg"
                  className="
                    group bg-primary text-white hover:bg-primary/90 
                    px-8 py-3 rounded-xl shadow-md hover:shadow-lg 
                    transition-all duration-300
                  "
                >
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>

              <Link to="/about">
                <Button
                  size="lg"
                  variant="outline"
                  className="
                    text-gray-800 border-primary hover:bg-primary/10
                    dark:text-foreground dark:hover:bg-primary/20
                    px-8 py-3 rounded-xl transition-all duration-300
                  "
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* 🌈 Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white dark:from-background to-transparent" />
      </section>


      {/* Featured Services Section */}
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
<section className="py-24 px-6 bg-gray-50 dark:bg-background overflow-hidden">
      
      <motion.div
        className="max-w-6xl mx-auto text-center"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        
        {/* 🔥 Heading */}
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-gray-900 dark:text-white">
          IntelRecon™
        </h1>

        {/* Description */}
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto">
          IntelRecon is an advanced intelligence and data analytics platform 
          designed to help organizations collect, process, and visualize 
          critical data for smarter and faster decision-making.
        </p>

        {/* 🖼️ Image Section */}
        <motion.div
          className="relative mb-16"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <OptimizedImage
            src={intelrecon}
            alt="IntelRecon"
            className="w-full h-auto shadow-2xl 
                       rounded-[40px] 
                       [clip-path:polygon(0_0,100%_0,100%_88%,0_100%)]
                       transition duration-500 hover:scale-[1.02]
                       dark:brightness-90 dark:contrast-110"
          />

          {/* ✅ Smart Gradient Overlay */}
          <div className="absolute inset-0 rounded-[40px] 
            bg-gradient-to-t from-black/30 via-black/10 to-transparent 
            dark:from-white/10 dark:via-transparent dark:to-transparent">
          </div>
        </motion.div>

        {/* 📊 Features */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 text-left">
          
          {[
            {
              title: "Data Collection",
              desc: "Gather intelligence data from multiple sources efficiently.",
            },
            {
              title: "Analytics",
              desc: "Powerful analytics to derive meaningful insights.",
            },
            {
              title: "Visualization",
              desc: "Interactive dashboards and real-time visual reports.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="p-6 bg-white dark:bg-gray-900 rounded-2xl 
                         shadow-md hover:shadow-xl transition duration-300"
            >
              <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">
                {item.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* 🚀 Button */}
        <motion.a
          href="https://intelrecon.zentraahub.com"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="inline-block mt-14 px-10 py-4 
                     bg-black text-white 
                     dark:bg-white dark:text-black
                     rounded-full text-lg font-medium
                     hover:bg-gray-800 dark:hover:bg-gray-200
                     transition duration-300"
        >
          Launch IntelRecon
        </motion.a>

      </motion.div>
    </section>
     

      {/* Why Choose Us Section */}
      <LazyBackground
        src={whypart}
        className="py-24 relative overflow-hidden bg-cover bg-center bg-no-repeat"
      >
        <div className="absolute inset-0 bg-background/90 dark:bg-background/80" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Why Partner With Us?</h2>
            <p className="text-xl text-muted-foreground">
              Driving your success with unparalleled expertise and a commitment to quality.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <Card
                key={index}
                className={`animate-on-scroll text-center p-8 bg-card shadow-lg transition-all duration-700 translate-y-4 opacity-0`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <item.icon className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-semibold text-card-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </LazyBackground>


      {/* CTA Section */}
      <LazyBackground
        src={bgbanner}
        className="py-24 relative overflow-hidden bg-cover bg-center bg-no-repeat transition-colors duration-500"
      >
        <div className="absolute inset-0 bg-[#dbeeff]/80 dark:bg-background/80" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,...')] opacity-10" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8 animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-muted-foreground">
              Let's discuss how we can help you achieve your digital transformation goals.
            </p>
            <br />
            <Link to="/contact">
              <Button size="lg" className="shadow-lg text-black hover:text-white">
                Schedule a Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </LazyBackground>

      <Footer />
    </div>
  );
};

export default Index;

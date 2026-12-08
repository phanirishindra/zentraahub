import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

import { Link } from "react-router-dom";

import { 
  Database, 
  Shuffle, 
  GitMerge, 
  Cpu, 
  ShieldCheck, 
  BarChart3, 
  Server, 
  Brain, 
  ArrowRight, 
  MoveRight, 
  Layers, 
  Cloud, 
  Lock, 
  Zap, 
  Activity
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// ✅ Replace these with your actual asset paths
import intelreconImg from "@/assets/intelrecon.png?w=960&format=webp&quality=78"; 
import bgHero from "@/assets/intelrecon-bgg.png?w=1920&format=webp&quality=75";
import bgStats from "@/assets/intelrecon-bg-banner.png?w=1920&format=webp&quality=75";
import view from "@/assets/intelrecon1.png?w=960&format=webp&quality=78";
import { OptimizedImage } from "@/components/OptimizedImage";
import { LazyBackground } from "@/components/LazyBackground";

const IntelRecon = () => {
  // ✅ Advanced Scroll Animation Logic
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("translate-y-10", "opacity-0", "translate-x-10", "-translate-x-10");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".animate-on-scroll").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const pipeline = [
    { icon: Database, title: "Data Ingest", desc: "Multi-source ingestion via files, DB connections, and APIs with normalization." },
    { icon: Shuffle, title: "Transform Engine", desc: "Schema mapping, rule-based transformations, and complex data processing." },
    { icon: GitMerge, title: "Match Engine", desc: "Advanced reconciliation engine with tracking, history, and analytics." },
  ];

  const performanceMetrics = [
    { icon: Zap, value: "Sub-ms", label: "Processing Latency" },
    { icon: Activity, value: "10M+", label: "Records Per Minute" },
    { icon: ShieldCheck, value: "100%", label: "Data Sovereignty" },
  ];

  const features = [
    { icon: Cpu, title: "High-Concurrency Runtime", description: "In-memory processing designed for massive enterprise data workloads." },
    { icon: Server, title: "Redis Cache Layer", description: "Cross-session consistency with ultra-fast sub-millisecond response times." },
    { icon: BarChart3, title: "Audit & Analytics", description: "Comprehensive tracking, history, and performance visibility for every record." },
    { icon: Brain, title: "AI-Powered Mapping", description: "Google Gemini integration for intelligent schema classification and mapping." },
    { icon: Lock, title: "VPC Isolation", description: "Deployed entirely within your AWS/On-prem environment. Data never leaves." },
    { icon: Layers, title: "Schema Normalization", description: "Standardize disparate data sources into a unified structure automatically." },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* ================= HERO SECTION ================= */}
      <section 
        className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bgHero})` }}
      >   
        <div className="absolute inset-0 bg-background/85 dark:bg-background/90" /> 
        {/* SVG Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgwLDEyMCwyNTUsMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30" />
        
        <div className="container mx-auto px-6 relative z-10 py-32 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight opacity-0 animate-[fadeInUp_0.8s_ease-out_0.1s_forwards]">
              IntelRecon<span className="text-primary">™</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto opacity-0 animate-[fadeInUp_0.8s_ease-out_0.3s_forwards]">
            Enterprise-grade data reconciliation platform to ingest, transform, and match data with high accuracy and security. 
            IntelRecon enables real-time insights, seamless integration, and smarter decision-making at scale.
          </p>
            <div className="flex justify-center gap-4 opacity-0 animate-[fadeInUp_0.8s_ease-out_0.5s_forwards]">
              

              <a 
              href="https://intelrecon.zentraahub.com" 
              target="_blank" 
              className="inline-block"
            >
              
            
             
                <Button 
                  size="lg" 
                  className="rounded-full px-8 shadow-xl shadow-primary/20 transition-all duration-300 group-hover:shadow-primary/40 group-hover:-translate-y-1 hover:text-black"
                >
                  Explore Platform 
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              
              </a>
            </div>
          </div>
        </div>
      </section>



{/* ================= ABOUT INTELRECON ================= */}
<section className="py-24 bg-background">
  <div className="container mx-auto px-6 max-w-6xl">

    <div className="grid md:grid-cols-2 gap-12 items-center">

      {/* LEFT IMAGE WITH TEXT OVERLAY */}
      <div className="relative group animate-on-scroll opacity-0 -translate-x-10 transition-all duration-1000">

        {/* Glow Effect */}
        <div className="absolute -inset-4 bg-primary/10 rounded-[2rem] blur-2xl group-hover:bg-primary/20 transition-all duration-500"></div>

        {/* Image */}
        <div className="relative overflow-hidden rounded-2xl border border-border shadow-2xl">
          <OptimizedImage 
            src={intelreconImg} 
            alt="IntelRecon Overview" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

          {/* Overlay Text */}
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <h3 className="text-2xl font-bold mb-2">
              Intelligent Data Platform
            </h3>
            <p className="text-sm opacity-90">
              Transform raw data into actionable insights with AI-powered analytics.
            </p>
          </div>
        </div>
      </div>


      {/* RIGHT CONTENT */}
      <div className="animate-on-scroll opacity-0 translate-x-10 transition-all duration-1000">

        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          What is IntelRecon?
        </h2>

        <p className="text-xl text-muted-foreground leading-relaxed mb-6">
        IntelRecon is a self-service data reconciliation and analytics platform that enables organizations 
        to ingest data from multiple heterogeneous sources, perform intelligent matching across configurable 
        dimensions, and identify discrepancies with ease.
      </p>

      <p className="text-lg text-muted-foreground leading-relaxed">
        With real-time monitoring, advanced analytics, and interactive visualizations, IntelRecon empowers 
        businesses to quickly detect inconsistencies and make accurate, data-driven decisions without 
        requiring deep technical expertise.
      </p>

      </div>

    </div>

  </div>
</section>


{/* ================= KEY FEATURES ================= */}
<section className="py-24 bg-primary/5 dark:bg-white/5">
  <div className="container mx-auto px-6 max-w-6xl">

    <div className="text-center mb-16 animate-on-scroll opacity-0 translate-y-10">
      <h2 className="text-4xl font-bold mb-4">Key Features</h2>
      <p className="text-muted-foreground text-lg">
        Designed for performance, scalability, and intelligent insights.
      </p>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      
      {[
        { title: "Real-time Data Processing", desc: "Process and analyze data instantly as it flows into the system." },
        { title: "AI-driven Analytics", desc: "Leverage AI to identify patterns and generate predictive insights." },
        { title: "Custom Dashboards", desc: "Build interactive dashboards tailored to your business needs." },
        { title: "Secure Data Handling", desc: "Enterprise-grade security ensuring complete data protection." },
        { title: "Scalable Architecture", desc: "Handle millions of records with high-performance infrastructure." },
        { title: "Multi-source Integration", desc: "Connect seamlessly with APIs, databases, and external systems." },
      ].map((item, idx) => (
        <div 
          key={idx}
          className="p-6 bg-card rounded-2xl shadow-lg border border-border animate-on-scroll opacity-0 translate-y-10 transition-all duration-700"
          style={{ transitionDelay: `${idx * 100}ms` }}
        >
          <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
          <p className="text-muted-foreground">{item.desc}</p>
        </div>
      ))}

    </div>
  </div>
</section>


{/* ================= USE CASES ================= */}
<section className="py-24 bg-background">
  <div className="container mx-auto px-6 max-w-6xl">

    <div className="text-center mb-16 animate-on-scroll opacity-0 translate-y-10">
      <h2 className="text-4xl font-bold mb-4">Use Cases</h2>
      <p className="text-muted-foreground text-lg">
        IntelRecon adapts to multiple industries and business needs.
      </p>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

      {[
        "Business Intelligence & Reporting",
        "Risk Analysis & Monitoring",
        "Operational Insights",
        "Decision Support Systems",
      ].map((item, idx) => (
        <div 
          key={idx}
          className="p-6 text-center bg-card rounded-xl shadow border border-border animate-on-scroll opacity-0 translate-y-10 transition-all duration-700"
          style={{ transitionDelay: `${idx * 100}ms` }}
        >
          <p className="font-medium">{item}</p>
        </div>
      ))}

    </div>
  </div>
</section>



{/* ================= EXPLORE PLATFORM (UPDATED) ================= */}
<section className="relative py-28 bg-background overflow-hidden">

  {/* Background Glow */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 blur-[120px] opacity-40" />
  </div>

  <div className="container mx-auto px-6 relative z-10">

    {/* Heading */}
    <div className="text-center max-w-3xl mx-auto mb-20">
      <h2 className="text-4xl md:text-5xl font-bold mb-6">
        Explore IntelRecon Platform
      </h2>
      <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
        Discover the core modules powering your data intelligence workflow — 
        from ingestion to transformation, reconciliation, and analytics.
      </p>
    </div>

    {/* Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">

      {[
        {
          title: "Data Ingestion",
          desc: "Seamlessly connect APIs, databases, and files with automated ingestion pipelines.",
          icon: <Database className="h-8 w-8" />,
       
        },
        {
          title: "Transform & Mapping",
          desc: "Define schema mapping, apply transformations, and standardize data using powerful rule-based processing.",
          icon: <Shuffle className="h-8 w-8" />,
          
          highlight: true,
        },
        {
          title: "Match Engine",
          desc: "Reconcile datasets with high accuracy while maintaining full tracking and audit history.",
          icon: <GitMerge className="h-8 w-8" />,
      
        },
        {
          title: "Analytics",
          desc: "Gain actionable insights through real-time dashboards and advanced data visualizations.",
          icon: <BarChart3 className="h-8 w-8" />,
       
        },
      ].map((item, i) => (
        <Link key={i} to={item.link}>

          <div className="group relative h-full p-[1px] rounded-2xl bg-gradient-to-br from-primary/40 via-transparent to-primary/20 hover:from-primary hover:to-primary/60 transition-all duration-500">

            {/* Highlight Tag */}
            {item.highlight && (
              <div className="absolute top-3 right-3 text-[10px] bg-primary/20 text-primary px-2 py-1 rounded-full backdrop-blur">
                Core
              </div>
            )}

            {/* Card */}
            <div className="h-full rounded-2xl bg-card/80 backdrop-blur-xl border border-border/50 p-6 flex flex-col hover:scale-[1.04] hover:shadow-2xl transition-all duration-500">

              {/* Icon */}
              <div className="mb-6 text-primary group-hover:scale-110 transition">
                {item.icon}
              </div>

              {/* Content */}
              <div className="space-y-3">
                <h3 className="text-xl font-semibold">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>

            </div>
          </div>

        </Link>
      ))}

    </div>
  </div>
</section>
      {/* ================= PIPELINE FLOW ================= */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto border border-primary/20 rounded-3xl shadow-2xl shadow-primary/5 bg-card/50 backdrop-blur-sm p-8 md:p-16 animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="text-4xl font-bold text-center mb-12">The System Pipeline Flow</h2>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                {pipeline.map((item, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-start space-x-5 p-6 bg-background/60 rounded-2xl shadow-sm border border-border/50 animate-on-scroll opacity-0 -translate-x-10 transition-all duration-700"
                    style={{ transitionDelay: `${idx * 200}ms` }}
                  >
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="relative group animate-on-scroll opacity-0 translate-x-10 transition-all duration-1000">
                <div className="absolute -inset-4 bg-primary/10 rounded-[2rem] blur-2xl group-hover:bg-primary/20 transition-all duration-500"></div>
                <div className="relative rounded-2xl overflow-hidden border border-border shadow-2xl">
                <OptimizedImage 
              src={view} 
              alt="Pipeline Interface" 
              className="w-full h-[350px] object-cover transition-transform duration-500 group-hover:scale-110" 
            />
              </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SUCCESS METRICS ================= */}
      <section className="py-24 bg-primary/5 dark:bg-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {performanceMetrics.map((metric, idx) => (
              <Card 
                key={idx} 
                className="text-center p-10 bg-card border-none shadow-xl animate-on-scroll opacity-0 translate-y-10 transition-all duration-700"
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                <metric.icon className="h-10 w-10 text-primary mx-auto mb-4" />
                <div className="text-5xl font-bold text-primary mb-2">{metric.value}</div>
                <p className="text-lg font-medium text-muted-foreground">{metric.label}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FEATURES GRID ================= */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20 animate-on-scroll opacity-0 translate-y-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Core Capabilities</h2>
            <p className="text-xl text-muted-foreground">High-performance architecture built for mission-critical data integrity.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <Card 
                key={idx} 
                className="group border-border/50 bg-card/50 hover:bg-card transition-all duration-500 animate-on-scroll opacity-0 translate-y-10"
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <CardContent className="p-8 space-y-4">
                  <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <feature.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

         {/* ================= SECURITY & INTEGRATION ================= */}
<section className="py-24 bg-background">
  <div className="container mx-auto px-6">

    <div className="text-center max-w-3xl mx-auto mb-16 animate-on-scroll opacity-0 translate-y-10">
      <h2 className="text-4xl md:text-5xl font-bold mb-6">
        Enterprise Security & Integration
      </h2>
      <p className="text-xl text-muted-foreground">
        Built for secure deployments with seamless integration across your infrastructure.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">

      {/* Security */}
      <div className="space-y-6 animate-on-scroll opacity-0 -translate-x-10 transition-all duration-700">
        <h3 className="text-2xl font-bold border-l-4 border-primary pl-4">
          Security Architecture
        </h3>

        <ul className="space-y-4 text-muted-foreground">
          <li>• Deployed fully within customer AWS / On-Prem environment</li>
          <li>• Complete VPC isolation with private subnets</li>
          <li>• IAM-controlled access and encryption key ownership</li>
          <li>• No external data exposure — zero data leakage risk</li>
          <li>• Integrated logging, monitoring, and backup systems</li>
        </ul>
      </div>

      {/* Integration */}
      <div className="space-y-6 animate-on-scroll opacity-0 translate-x-10 transition-all duration-700">
        <h3 className="text-2xl font-bold border-l-4 border-primary pl-4">
          Integration & Data Flow
        </h3>

        <ul className="space-y-4 text-muted-foreground">
          <li>• REST APIs built on Node.js & Express</li>
          <li>• MongoDB for application state management</li>
          <li>• Redis for caching & session coordination</li>
          <li>• AI integration via secure server-side Gemini calls</li>
          <li>• Supports file, DB, and API-based ingestion pipelines</li>
        </ul>
      </div>

    </div>
  </div>
</section>

    {/* ================= BENEFITS ================= */}
<section className="py-24 bg-primary/10 dark:bg-white/10">
  <div className="container mx-auto px-6 max-w-5xl text-center">

    <div className="mb-16 animate-on-scroll opacity-0 translate-y-10">
      <h2 className="text-4xl font-bold mb-4">Why Choose IntelRecon?</h2>
      <p className="text-muted-foreground text-lg">
        Delivering measurable value to your business operations.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-8">

      {[
        "Faster decision-making with real-time insights",
        "Improved data visibility across systems",
        "Enhanced operational efficiency",
        "Reduced risks through intelligent monitoring",
      ].map((item, idx) => (
        <div 
          key={idx}
          className="p-6 bg-card rounded-xl shadow border border-border animate-on-scroll opacity-0 translate-y-10 transition-all duration-700"
          style={{ transitionDelay: `${idx * 100}ms` }}
        >
          <p className="font-medium">{item}</p>
        </div>
      ))}

    </div>
  </div>
</section>

      {/* ================= SECURITY BANNER (Fixed Background) ================= */}
      <LazyBackground
        src={bgStats}
        className="relative py-32 bg-center bg-cover bg-no-repeat"
      >
        <div className="absolute inset-0 bg-black/75 backdrop-blur-[2px]"></div>
        <div className="relative container mx-auto px-6 text-center text-white space-y-8 animate-on-scroll">
          <ShieldCheck className="h-16 w-16 text-primary mx-auto" />
          <h2 className="text-4xl md:text-6xl font-bold max-w-4xl mx-auto">
            Your Data. Your Environment. 
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            IntelRecon is deployed entirely within your secure boundary. No data ever leaves your VPC, ensuring 100% compliance with corporate security mandates.
          </p>
          <div className="flex flex-wrap justify-center gap-6 pt-4">
            <span className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20"><Cloud className="h-4 w-4" /> AWS Ready</span>
            <span className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20"><Server className="h-4 w-4" /> On-Prem</span>
            <span className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20"><Lock className="h-4 w-4" /> IAM Integrated</span>
          </div>
        </div>
      </LazyBackground>



      {/* ================= FINAL CTA ================= */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-primary text-primary-foreground rounded-[3rem] p-12 md:p-20 text-center space-y-8 shadow-2xl shadow-primary/30 animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-bold">Ready to Launch IntelRecon?</h2>
            <p className="text-xl opacity-90 max-w-xl mx-auto">
              Transform your data reconciliation workflow today with our high-concurrency engine.
            </p>
            <a 
              href="https://intelrecon.zentraahub.com" 
              target="_blank" 
              className="inline-block"
            >
              <Button size="lg" variant="secondary" className="rounded-full px-10 h-14 text-lg font-bold group">
                Launch Dashboard 
                <MoveRight className="ml-2 h-6 w-6 group-hover:translate-x-2 transition-transform" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default IntelRecon;
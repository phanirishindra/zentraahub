import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";
import {
  Database,
  Shuffle,
  GitMerge,
  Brain,
  ShieldCheck,
  BarChart3,
  ArrowRight,
  MoveRight,
  Layers,
  Cloud,
  Lock,
  Zap,
  FileSpreadsheet,
  MessageSquare,
  Workflow,
  Server,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import intelxbg from "@/assets/intelxbg.png?w=1920&format=webp&quality=75";
import intelxformImg from "@/assets/intelxpostt.png?w=960&format=webp&quality=78";
import { OptimizedImage } from "@/components/OptimizedImage";

const IntelXform = () => {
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
    { icon: Database, title: "Metadata Ingestion", desc: "Connect databases, upload files, or define schemas manually with AI-powered metadata profiling." },
    { icon: Brain, title: "AI Mapping Engine", desc: "Semantic similarity, naming conventions, and datatype compatibility drive intelligent source-to-target recommendations." },
    { icon: GitMerge, title: "Transformation & Load", desc: "Execute SQL, Spark, and rule-based transformations with preview, validation, and governed deployment." },
  ];

  const performanceMetrics = [
    { icon: Zap, value: "AI-First", label: "Mapping Recommendations" },
    { icon: Workflow, value: "End-to-End", label: "Source-to-Target Workflow" },
    { icon: ShieldCheck, value: "100%", label: "Governed Mapping Assets" },
  ];

  const features = [
    { icon: MessageSquare, title: "Prompt-Based Mapping UI", description: "Interact with target columns using guided prompts and mapping actions for faster onboarding." },
    { icon: Layers, title: "Default, Direct & Derived Mappings", description: "Support for datatype-aware defaults, direct field selection, and natural-language derived rules." },
    { icon: Brain, title: "AI Recommendation Engine", description: "Leverages semantic similarity, sample profiling, and naming conventions for accurate suggestions." },
    { icon: Shuffle, title: "Transformation Engine", description: "Executes SQL, Spark, and rule-based processing with editable AI-generated logic." },
    { icon: BarChart3, title: "Preview & Validation", description: "Displays transformed sample data, errors, and compatibility validations before deployment." },
    { icon: FileSpreadsheet, title: "Mapping Export", description: "Export Excel, CSV, and JSON mapping artifacts for reuse across enterprise interfaces." },
    { icon: Lock, title: "Security & Governance", description: "RBAC, data masking, audit logs, and AI prompt governance for enterprise compliance." },
    { icon: Server, title: "Execution & Data Load", description: "Supports insert, merge, upsert, and batch execution into target systems." },
    { icon: Workflow, title: "Versioning & Approval", description: "Editable mappings with history, version control, and approval workflows." },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Section */}
      <section
        className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${intelxbg})` }}
      >
        <div className="absolute inset-0 bg-background/85 dark:bg-background/90" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgwLDEyMCwyNTUsMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30" />

        <div className="container mx-auto px-6 relative z-10 py-32 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight opacity-0 animate-[fadeInUp_0.8s_ease-out_0.1s_forwards]">
              IntelXform<span className="text-primary">™</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto opacity-0 animate-[fadeInUp_0.8s_ease-out_0.3s_forwards]">
              AI-powered source-to-target data mapping and transformation platform.
              Reduce manual effort, accelerate interface onboarding, and establish reusable governed mapping assets.
            </p>
            <div className="flex justify-center gap-4 opacity-0 animate-[fadeInUp_0.8s_ease-out_0.5s_forwards]">
              <Link to="/contact" className="inline-block group">
                <Button
                  size="lg"
                  className="rounded-full px-8 shadow-xl shadow-primary/20 transition-all duration-300 group-hover:shadow-primary/40 group-hover:-translate-y-1 hover:text-black"
                >
                  Explore Platform
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative group animate-on-scroll opacity-0 -translate-x-10 transition-all duration-1000">
              <div className="absolute -inset-4 bg-primary/10 rounded-[2rem] blur-2xl group-hover:bg-primary/20 transition-all duration-500"></div>
              <div className="relative overflow-hidden rounded-2xl border border-border shadow-2xl">
                <OptimizedImage
                  src={intelxformImg}
                  alt="IntelXform Overview"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">S2TAI Mapping Platform</h3>
                  <p className="text-sm opacity-90">
                    Intelligent source-to-target mapping with AI-assisted recommendations and governed deployment.
                  </p>
                </div>
              </div>
            </div>

            <div className="animate-on-scroll opacity-0 translate-x-10 transition-all duration-1000">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">What is IntelXform?</h2>
              <p className="text-xl text-muted-foreground leading-relaxed mb-6">
                IntelXform is an AI-powered data mapping and transformation application that enables intelligent
                source-to-target mapping using metadata analysis, AI-assisted recommendations, prompt-based mapping,
                transformation execution, preview, and governed deployment.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From metadata ingestion to AI-assisted mapping and target data load, IntelXform helps Business Analysts,
                Data Engineers, and ETL Developers reduce manual effort and improve mapping accuracy at enterprise scale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-24 bg-primary/5 dark:bg-white/5">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16 animate-on-scroll opacity-0 translate-y-10">
            <h2 className="text-4xl font-bold mb-4">Key Features</h2>
            <p className="text-muted-foreground text-lg">
              End-to-end workflow from metadata ingestion to governed target data load.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Metadata Ingestion", desc: "Database connectors, file upload, and manual schema creation with AI profiling." },
              { title: "Prompt-Based Mapping", desc: "Guided prompts and mapping actions for intuitive target column configuration." },
              { title: "AI Recommendations", desc: "Semantic similarity and datatype compatibility for intelligent field matching." },
              { title: "Derived Mapping Rules", desc: "Describe business rules in natural language; AI generates editable SQL/PySpark logic." },
              { title: "Preview & Validation", desc: "View transformed sample data, errors, and compatibility checks before execution." },
              { title: "Governed Deployment", desc: "Version control, approval workflows, and reusable mapping assets across teams." },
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

      {/* Use Cases */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16 animate-on-scroll opacity-0 translate-y-10">
            <h2 className="text-4xl font-bold mb-4">Use Cases</h2>
            <p className="text-muted-foreground text-lg">
              IntelXform adapts to enterprise data integration and transformation needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Interface Onboarding",
              "ETL Development",
              "Data Migration",
              "Governance & Compliance",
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

      {/* Explore Platform */}
      <section className="relative py-28 bg-background overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 blur-[120px] opacity-40" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Explore IntelXform Platform</h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Discover the core modules powering your source-to-target mapping workflow — from metadata ingestion
              to AI-assisted mapping, transformation, and governed deployment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
            {[
              {
                title: "Metadata Ingestion",
                desc: "Connect databases, upload files, and profile schemas with AI-assisted metadata analysis.",
                icon: <Database className="h-8 w-8" />,
              },
              {
                title: "AI Mapping Engine",
                desc: "Get intelligent source-to-target recommendations using semantic similarity and profiling.",
                icon: <Brain className="h-8 w-8" />,
                highlight: true,
              },
              {
                title: "Transformation Engine",
                desc: "Execute SQL, Spark, and rule-based transformations with preview and validation.",
                icon: <Shuffle className="h-8 w-8" />,
              },
              {
                title: "Governance & Export",
                desc: "Version mappings, enforce approvals, and export Excel, CSV, and JSON artifacts.",
                icon: <ShieldCheck className="h-8 w-8" />,
              },
            ].map((item, i) => (
              <div key={i} className="group relative h-full p-[1px] rounded-2xl bg-gradient-to-br from-primary/40 via-transparent to-primary/20 hover:from-primary hover:to-primary/60 transition-all duration-500">
                {item.highlight && (
                  <div className="absolute top-3 right-3 text-[10px] bg-primary/20 text-primary px-2 py-1 rounded-full backdrop-blur">
                    Core
                  </div>
                )}
                <div className="h-full rounded-2xl bg-card/80 backdrop-blur-xl border border-border/50 p-6 flex flex-col hover:scale-[1.04] hover:shadow-2xl transition-all duration-500">
                  <div className="mb-6 text-primary group-hover:scale-110 transition">{item.icon}</div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pipeline Flow */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto border border-primary/20 rounded-3xl shadow-2xl shadow-primary/5 bg-card/50 backdrop-blur-sm p-8 md:p-16 animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="text-4xl font-bold text-center mb-12">The S2TAI Workflow</h2>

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
                    src={intelxformImg}
                    alt="IntelXform Interface"
                    className="w-full h-[350px] object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Metrics */}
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

      {/* Core Capabilities */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20 animate-on-scroll opacity-0 translate-y-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Core Capabilities</h2>
            <p className="text-xl text-muted-foreground">
              Enterprise-grade mapping and transformation built for accuracy, governance, and scale.
            </p>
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

      {/* Security & Integration */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 animate-on-scroll opacity-0 translate-y-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Security & Governance</h2>
            <p className="text-xl text-muted-foreground">
              Built for secure enterprise deployments with full auditability and access control.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
            <div className="space-y-6 animate-on-scroll opacity-0 -translate-x-10 transition-all duration-700">
              <h3 className="text-2xl font-bold border-l-4 border-primary pl-4">Governance Controls</h3>
              <ul className="space-y-4 text-muted-foreground">
                <li>• Role-based access control (RBAC) for mapping and execution</li>
                <li>• Data masking and sensitive field protection</li>
                <li>• Comprehensive audit logs for all mapping changes</li>
                <li>• AI prompt governance and approval workflows</li>
                <li>• Version history with rollback and change tracking</li>
              </ul>
            </div>

            <div className="space-y-6 animate-on-scroll opacity-0 translate-x-10 transition-all duration-700">
              <h3 className="text-2xl font-bold border-l-4 border-primary pl-4">Mapping Types</h3>
              <ul className="space-y-4 text-muted-foreground">
                <li>• Default — datatype-aware nulls, constants, dates, and expressions</li>
                <li>• Direct — search and select compatible source fields with AI recommendations</li>
                <li>• Derived — natural language business rules converted to SQL/PySpark logic</li>
                <li>• Export mapping artifacts in Excel, CSV, and JSON formats</li>
                <li>• Insert, merge, upsert, and batch execution into target systems</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-primary/10 dark:bg-white/10">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <div className="mb-16 animate-on-scroll opacity-0 translate-y-10">
            <h2 className="text-4xl font-bold mb-4">Why Choose IntelXform?</h2>
            <p className="text-muted-foreground text-lg">
              Delivering measurable value to data teams and enterprise integration programs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              "Reduce manual mapping effort with AI-assisted recommendations",
              "Accelerate onboarding of new data interfaces",
              "Improve mapping accuracy with semantic and datatype analysis",
              "Establish reusable, governed mapping assets across teams",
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

      {/* Security Banner */}
      

      {/* Final CTA */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-primary text-primary-foreground rounded-[3rem] p-12 md:p-20 text-center space-y-8 shadow-2xl shadow-primary/30 animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-bold">Ready to Launch IntelXform?</h2>
            <p className="text-xl opacity-90 max-w-xl mx-auto">
              Transform your source-to-target mapping workflow with AI-powered intelligence and governed deployment.
            </p>
            <Link to="/contact" className="inline-block">
              <Button size="lg" variant="secondary" className="rounded-full px-10 h-14 text-lg font-bold group">
                Get Started
                <MoveRight className="ml-2 h-6 w-6 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default IntelXform;

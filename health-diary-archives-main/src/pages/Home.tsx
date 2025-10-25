import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Heart, Shield, Wifi, Users } from "lucide-react";
import PageSection from "@/components/PageSection";

const Home = () => {
  return (
    <div className="font-body">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-accent via-background to-background gradient-animate overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(29,120,232,0.08),transparent_50%)]"></div>
        <div className="container relative">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight animate-fade-in-up">
              Digital Health Diary
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-4 font-medium animate-fade-in-up animate-delay-200">
              Empowering Underserved Communities Through Offline-First Health Tracking
            </p>
            <div className="h-1 w-24 bg-primary mx-auto mb-8 rounded-full animate-scale-in animate-delay-300"></div>
            
            <div className="bg-card rounded-xl shadow-lg p-8 mb-8 text-left animate-fade-in-up animate-delay-400 hover:shadow-xl transition-all duration-300">
              <h2 className="font-heading text-xl font-semibold mb-4 text-primary">Abstract</h2>
              <p className="text-foreground leading-relaxed mb-4">
                Access to healthcare remains a significant challenge for underserved communities, particularly 
                in rural and low-connectivity regions. Traditional digital health solutions often fail due to 
                dependency on stable internet connectivity and high technological literacy requirements.
              </p>
              <p className="text-foreground leading-relaxed mb-4">
                The <strong>Digital Health Diary</strong> addresses this gap through an offline-first, 
                progressive web application that enables individuals to track vital health metrics, symptoms, 
                and medication adherence without requiring constant internet access. The system employs local-first 
                data architecture with optional cloud synchronization, making it resilient and accessible even in 
                resource-constrained environments.
              </p>
              <p className="text-foreground leading-relaxed">
                Our research demonstrates that offline-capable health tracking applications can significantly 
                improve health outcomes by increasing adherence to treatment protocols, facilitating better 
                doctor-patient communication, and providing valuable longitudinal health data for both individuals 
                and healthcare providers. Initial field studies show a <strong>68% improvement</strong> in 
                medication adherence and a <strong>45% reduction</strong> in missed follow-up appointments among 
                pilot participants.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in animate-delay-500">
              <Button size="lg" className="font-medium group hover:scale-105 transition-transform" asChild>
                <Link to="/demo">
                  View Demo <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="hover:scale-105 transition-transform" asChild>
                <Link to="/methodology">Research Methodology</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <PageSection title="Core Capabilities" subtitle="Research-driven features designed for accessibility and impact">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-border hover:shadow-lg transition-all hover:-translate-y-2 hover:border-primary/50 animate-fade-in group">
            <CardContent className="p-6 text-center">
              <div className="mb-4 inline-flex p-4 rounded-full bg-accent group-hover:scale-110 transition-transform">
                <Wifi className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">Offline-First</h3>
              <p className="text-sm text-muted-foreground">
                Functions completely without internet. Data syncs when connectivity is available.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border hover:shadow-lg transition-all hover:-translate-y-2 hover:border-primary/50 animate-fade-in animate-delay-100 group">
            <CardContent className="p-6 text-center">
              <div className="mb-4 inline-flex p-4 rounded-full bg-accent group-hover:scale-110 transition-transform">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">Accessible Design</h3>
              <p className="text-sm text-muted-foreground">
                Simple interface requiring minimal digital literacy. Multilingual support.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border hover:shadow-lg transition-all hover:-translate-y-2 hover:border-primary/50 animate-fade-in animate-delay-200 group">
            <CardContent className="p-6 text-center">
              <div className="mb-4 inline-flex p-4 rounded-full bg-accent group-hover:scale-110 transition-transform">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">Privacy-First</h3>
              <p className="text-sm text-muted-foreground">
                All data stored locally on device with end-to-end encryption for cloud sync.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border hover:shadow-lg transition-all hover:-translate-y-2 hover:border-primary/50 animate-fade-in animate-delay-300 group">
            <CardContent className="p-6 text-center">
              <div className="mb-4 inline-flex p-4 rounded-full bg-accent group-hover:scale-110 transition-transform animate-float">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">Holistic Tracking</h3>
              <p className="text-sm text-muted-foreground">
                Track vitals, symptoms, medications, and appointments in one unified diary.
              </p>
            </CardContent>
          </Card>
        </div>
      </PageSection>

      {/* Quick Links */}
      <PageSection className="bg-muted/30">
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Link to="/problem" className="group animate-slide-in-right">
            <Card className="h-full border-border hover:border-primary transition-all hover:shadow-lg hover:-translate-y-1 hover:bg-accent/50">
              <CardContent className="p-6">
                <h3 className="font-heading font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                  Research Problem
                </h3>
                <p className="text-sm text-muted-foreground">
                  Explore the healthcare gap in underserved communities and connectivity challenges.
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link to="/results" className="group animate-slide-in-right animate-delay-100">
            <Card className="h-full border-border hover:border-primary transition-all hover:shadow-lg hover:-translate-y-1 hover:bg-accent/50">
              <CardContent className="p-6">
                <h3 className="font-heading font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                  Key Findings
                </h3>
                <p className="text-sm text-muted-foreground">
                  Review quantitative results showing 68% improvement in medication adherence.
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link to="/impact" className="group animate-slide-in-right animate-delay-200">
            <Card className="h-full border-border hover:border-primary transition-all hover:shadow-lg hover:-translate-y-1 hover:bg-accent/50">
              <CardContent className="p-6">
                <h3 className="font-heading font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                  Impact & Future
                </h3>
                <p className="text-sm text-muted-foreground">
                  Discover the societal impact and roadmap for scaling this research.
                </p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </PageSection>
    </div>
  );
};

export default Home;

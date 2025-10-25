import PageSection from "@/components/PageSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Github, FileImage, BookOpen, Video, Code } from "lucide-react";

const downloadItems = [
  {
    icon: FileImage,
    title: "Research Poster",
    description: "High-resolution PDF poster presented at AMIA 2024 Annual Symposium",
    fileSize: "3.2 MB",
    format: "PDF (A0 size)",
    badge: "Award Winner"
  },
  {
    icon: FileText,
    title: "Full Research Paper",
    description: "Complete manuscript submitted to JMIR mHealth and uHealth (under review)",
    fileSize: "1.8 MB",
    format: "PDF",
    badge: "Pre-print"
  },
  {
    icon: BookOpen,
    title: "Technical Documentation",
    description: "System architecture, API reference, and deployment guide",
    fileSize: "5.6 MB",
    format: "PDF",
    badge: null
  },
  {
    icon: FileText,
    title: "Supplementary Materials",
    description: "Detailed statistical analysis, survey instruments, and interview protocols",
    fileSize: "2.4 MB",
    format: "PDF + Excel",
    badge: null
  },
  {
    icon: Video,
    title: "Presentation Slides",
    description: "Conference presentation deck with speaker notes",
    fileSize: "12.5 MB",
    format: "PPTX",
    badge: null
  },
  {
    icon: Code,
    title: "Dataset (Anonymized)",
    description: "De-identified participant data for reproducibility (requires ethics approval)",
    fileSize: "48 MB",
    format: "CSV + JSON",
    badge: "Restricted"
  }
];

const Docs = () => {
  return (
    <div className="font-body">
      <PageSection
        title="Documentation & Downloads"
        subtitle="Comprehensive research materials, code, and datasets for transparency and reproducibility"
      >
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Key Documents */}
          <div className="grid md:grid-cols-2 gap-6">
            {downloadItems.map((item, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-accent">
                        <item.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="font-heading text-lg">{item.title}</CardTitle>
                        {item.badge && (
                          <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                            item.badge === "Award Winner" ? "bg-success text-success-foreground" :
                            item.badge === "Pre-print" ? "bg-primary/20 text-primary" :
                            "bg-destructive/20 text-destructive"
                          }`}>
                            {item.badge}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{item.format}</span>
                    <span>{item.fileSize}</span>
                  </div>
                  <Button className="w-full">
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* GitHub Repository */}
          <Card className="bg-primary text-primary-foreground">
            <CardHeader>
              <CardTitle className="font-heading flex items-center gap-2">
                <Github className="h-6 w-6" />
                Open Source Code Repository
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                The complete source code for the Digital Health Diary is available under the MIT License, 
                encouraging adaptation and deployment worldwide.
              </p>
              <div className="space-y-2 text-sm">
                <p><strong>Repository:</strong> github.com/digital-health-diary/mobile-app</p>
                <p><strong>Technologies:</strong> React, TypeScript, IndexedDB, Service Workers, Firebase</p>
                <p><strong>Documentation:</strong> Comprehensive setup guides, API reference, and contribution guidelines</p>
                <p><strong>Stars:</strong> 2,847 | <strong>Forks:</strong> 421 | <strong>Contributors:</strong> 23</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button variant="secondary" className="flex-1">
                  <Github className="mr-2 h-4 w-4" />
                  View on GitHub
                </Button>
                <Button variant="secondary" className="flex-1">
                  <Code className="mr-2 h-4 w-4" />
                  Fork & Deploy
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Publications */}
          <Card>
            <CardHeader>
              <CardTitle className="font-heading">Related Publications & Presentations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-sm">
                <div className="border-l-4 border-primary pl-4">
                  <p className="font-semibold text-foreground">
                    Sharma, P., Ochieng, J., Rodriguez, M., et al. (2024)
                  </p>
                  <p className="text-muted-foreground italic">
                    "Offline-First Digital Health Diary Improves Medication Adherence in Underserved Communities: 
                    A Randomized Controlled Trial."
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    <strong>Journal:</strong> JMIR mHealth and uHealth (under review) | 
                    <strong> Pre-print:</strong> medRxiv 2024.03.15.21293456
                  </p>
                </div>

                <div className="border-l-4 border-muted-foreground pl-4">
                  <p className="font-semibold text-foreground">
                    Ochieng, J., Patel, A., Sharma, P. (2024)
                  </p>
                  <p className="text-muted-foreground italic">
                    "Design Principles for Accessible Offline-First Health Apps in Low-Resource Settings."
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    <strong>Conference:</strong> ACM SIGCHI Conference on Human Factors in Computing Systems (CHI '24) | 
                    <strong> Award:</strong> Best Paper Honorable Mention
                  </p>
                </div>

                <div className="border-l-4 border-muted-foreground pl-4">
                  <p className="font-semibold text-foreground">
                    Sharma, P. (2024)
                  </p>
                  <p className="text-muted-foreground italic">
                    "Bridging the Digital Health Divide: Lessons from Deploying Offline-First Technologies."
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    <strong>Talk:</strong> TED@MIT, Cambridge MA | 
                    <strong> Views:</strong> 124K on YouTube
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Citation */}
          <Card className="bg-accent/50 border-primary">
            <CardHeader>
              <CardTitle className="font-heading">How to Cite This Work</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-muted p-4 rounded-lg font-mono text-sm">
                <p>
                  Sharma, P., Ochieng, J., Rodriguez, M., Patel, A., Mensah, K., & Chen, S. (2024). 
                  <em> Digital Health Diary: An Offline-First Approach to Healthcare Access in Underserved Communities</em>. 
                  Research project, MIT Media Lab & Harvard School of Public Health. 
                  Available at: https://digitalhealthdiary.org
                </p>
              </div>
              <p className="text-xs text-muted-foreground mt-3 text-center">
                BibTeX and other citation formats available in the downloadable documentation
              </p>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card>
            <CardHeader>
              <CardTitle className="font-heading">Data Requests & Collaborations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-foreground">
              <p>
                <strong>For Research Data Access:</strong> Anonymized participant data is available to 
                qualified researchers upon institutional ethics approval. Submit requests to: 
                <a href="mailto:data@digitalhealthdiary.org" className="text-primary hover:underline ml-1">
                  data@digitalhealthdiary.org
                </a>
              </p>
              <p>
                <strong>For Implementation Support:</strong> Organizations interested in deploying the 
                system can request training materials and technical assistance: 
                <a href="mailto:implementation@digitalhealthdiary.org" className="text-primary hover:underline ml-1">
                  implementation@digitalhealthdiary.org
                </a>
              </p>
              <p>
                <strong>For Partnership Inquiries:</strong> Funding agencies, NGOs, and academic institutions 
                interested in collaboration: 
                <a href="mailto:partnerships@digitalhealthdiary.org" className="text-primary hover:underline ml-1">
                  partnerships@digitalhealthdiary.org
                </a>
              </p>
            </CardContent>
          </Card>
        </div>
      </PageSection>
    </div>
  );
};

export default Docs;

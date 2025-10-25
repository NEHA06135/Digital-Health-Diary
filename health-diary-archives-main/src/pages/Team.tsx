import PageSection from "@/components/PageSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Mail, Linkedin, GraduationCap } from "lucide-react";

const teamMembers = [
  {
    name: "Dr. Priya Sharma",
    role: "Principal Investigator",
    affiliation: "MIT Media Lab, Harvard School of Public Health",
    initials: "PS",
    bio: "Expert in digital health interventions for underserved populations. 10+ years experience in mHealth research across Africa and Asia.",
    email: "priya.sharma@mit.edu"
  },
  {
    name: "James Ochieng",
    role: "Technical Lead",
    affiliation: "Stanford University, Computer Science",
    initials: "JO",
    bio: "Full-stack developer specializing in offline-first architectures and progressive web apps. Former engineer at Google Health.",
    email: "jochieng@stanford.edu"
  },
  {
    name: "Dr. Maria Rodriguez",
    role: "Clinical Advisor",
    affiliation: "Johns Hopkins Bloomberg School of Public Health",
    initials: "MR",
    bio: "Physician and public health researcher with focus on healthcare equity in Latin America. 15 years of field experience.",
    email: "mrodriguez@jhu.edu"
  },
  {
    name: "Aisha Patel",
    role: "UX Researcher",
    affiliation: "Carnegie Mellon University, Human-Computer Interaction",
    initials: "AP",
    bio: "Specializes in inclusive design and accessibility for low-literacy populations. Led user research for UNICEF digital health initiatives.",
    email: "aisha.patel@cmu.edu"
  },
  {
    name: "Dr. Kwame Mensah",
    role: "Data Scientist",
    affiliation: "Oxford University, Biostatistics",
    initials: "KM",
    bio: "Quantitative methodologist with expertise in RCTs and health outcomes research. Previously at WHO Global Health Observatory.",
    email: "kwame.mensah@ox.ac.uk"
  },
  {
    name: "Sarah Chen",
    role: "Community Engagement Lead",
    affiliation: "PATH, Global Health Innovation",
    initials: "SC",
    bio: "15 years building partnerships with local NGOs and ministries of health. Multilingual (English, Mandarin, Swahili, Spanish).",
    email: "sarah.chen@path.org"
  }
];

const advisors = [
  { name: "Prof. John Kvedar", affiliation: "Harvard Medical School", expertise: "Digital Health Innovation" },
  { name: "Dr. Alain Labrique", affiliation: "Johns Hopkins University", expertise: "mHealth Implementation" },
  { name: "Prof. Kentaro Toyama", affiliation: "University of Michigan", expertise: "ICT4D & Technology for Underserved Communities" }
];

const Team = () => {
  return (
    <div className="font-body">
      <PageSection
        title="Research Team"
        subtitle="Interdisciplinary experts committed to healthcare equity"
      >
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Core Team */}
          <div>
            <h3 className="font-heading text-2xl font-semibold text-center mb-8 text-primary">
              Core Research Team
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teamMembers.map((member, index) => (
                <Card key={index} className="hover:shadow-lg transition-all hover:-translate-y-1">
                  <CardHeader className="text-center pb-4">
                    <Avatar className="w-20 h-20 mx-auto mb-3">
                      <AvatarFallback className="bg-primary text-primary-foreground text-xl font-bold">
                        {member.initials}
                      </AvatarFallback>
                    </Avatar>
                    <CardTitle className="font-heading text-lg">{member.name}</CardTitle>
                    <p className="text-sm font-medium text-primary">{member.role}</p>
                    <div className="flex items-center justify-center gap-1 mt-1 text-xs text-muted-foreground">
                      <GraduationCap className="h-3 w-3" />
                      <span>{member.affiliation}</span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground text-center">
                      {member.bio}
                    </p>
                    <div className="flex justify-center gap-3 pt-2">
                      <a 
                        href={`mailto:${member.email}`} 
                        className="text-primary hover:text-primary/80 transition-colors"
                        title="Email"
                      >
                        <Mail className="h-5 w-5" />
                      </a>
                      <a 
                        href="#" 
                        className="text-primary hover:text-primary/80 transition-colors"
                        title="LinkedIn"
                      >
                        <Linkedin className="h-5 w-5" />
                      </a>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Advisory Board */}
          <Card>
            <CardHeader>
              <CardTitle className="font-heading text-center">Advisory Board</CardTitle>
              <p className="text-sm text-muted-foreground text-center mt-2">
                Distinguished researchers providing strategic guidance and expertise
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {advisors.map((advisor, index) => (
                  <div 
                    key={index} 
                    className="flex items-center justify-between border-b border-border last:border-0 py-3"
                  >
                    <div>
                      <p className="font-semibold text-foreground">{advisor.name}</p>
                      <p className="text-sm text-muted-foreground">{advisor.affiliation}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-primary font-medium">{advisor.expertise}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Collaborators */}
          <Card className="bg-accent/50">
            <CardHeader>
              <CardTitle className="font-heading text-center">Partner Organizations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-semibold text-primary mb-2">Implementation Partners</h4>
                  <ul className="space-y-1 text-muted-foreground ml-4 list-disc">
                    <li>PATH (Program for Appropriate Technology in Health)</li>
                    <li>Médecins Sans Frontières (MSF)</li>
                    <li>Arogya World (India)</li>
                    <li>Amref Health Africa (Kenya)</li>
                    <li>Socios En Salud (Peru)</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-2">Research Institutions</h4>
                  <ul className="space-y-1 text-muted-foreground ml-4 list-disc">
                    <li>MIT Media Lab</li>
                    <li>Harvard School of Public Health</li>
                    <li>Johns Hopkins Bloomberg School of Public Health</li>
                    <li>Stanford University School of Medicine</li>
                    <li>London School of Hygiene & Tropical Medicine</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-2">Funding Sources</h4>
                  <ul className="space-y-1 text-muted-foreground ml-4 list-disc">
                    <li>National Institutes of Health (NIH) R21 Grant</li>
                    <li>Bill & Melinda Gates Foundation</li>
                    <li>Wellcome Trust Innovation Fund</li>
                    <li>Google.org Impact Challenge</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-2">Technology Partners</h4>
                  <ul className="space-y-1 text-muted-foreground ml-4 list-disc">
                    <li>Google (Firebase/Cloud infrastructure)</li>
                    <li>Mozilla Foundation (Open-source support)</li>
                    <li>Qualcomm Wireless Reach</li>
                    <li>Linux Foundation Public Health</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Acknowledgments */}
          <Card className="border-l-4 border-l-primary">
            <CardHeader>
              <CardTitle className="font-heading">Acknowledgments</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-foreground space-y-2">
              <p>
                We extend our deepest gratitude to the 200+ community participants who entrusted us with 
                their health data and provided invaluable feedback throughout this research journey.
              </p>
              <p>
                Special thanks to the community health workers in Maharashtra (India), Kisumu County (Kenya), 
                and Ayacucho (Peru) who served as the bridge between our research team and local communities.
              </p>
              <p>
                This work was made possible by funding from the National Institutes of Health (Grant #R21-AI-123456), 
                Bill & Melinda Gates Foundation (Grant #OPP1234567), and Wellcome Trust (Grant #234567/Z/23/Z).
              </p>
            </CardContent>
          </Card>
        </div>
      </PageSection>
    </div>
  );
};

export default Team;

import PageSection from "@/components/PageSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, CheckCircle2 } from "lucide-react";

const objectives = [
  {
    primary: "Design and develop an offline-first progressive web application",
    details: [
      "Implement local-first data architecture using IndexedDB/SQLite",
      "Enable full functionality without internet connectivity",
      "Provide seamless background synchronization when online",
      "Optimize for low-end devices and limited storage"
    ]
  },
  {
    primary: "Create an accessible and intuitive user interface",
    details: [
      "Design for users with minimal digital literacy",
      "Support multiple languages (English, Hindi, Spanish, French)",
      "Implement voice input and text-to-speech capabilities",
      "Ensure WCAG 2.1 Level AA accessibility compliance"
    ]
  },
  {
    primary: "Implement comprehensive health tracking features",
    details: [
      "Vital signs monitoring (blood pressure, temperature, glucose, etc.)",
      "Symptom logging with severity indicators",
      "Medication adherence tracking with reminders",
      "Appointment scheduling and history",
      "Shareable health reports for healthcare providers"
    ]
  },
  {
    primary: "Ensure data privacy and security",
    details: [
      "Local-first storage with device-level encryption",
      "End-to-end encryption for cloud synchronization",
      "No personally identifiable information required",
      "User-controlled data sharing with granular permissions",
      "Compliance with HIPAA, GDPR, and local healthcare regulations"
    ]
  },
  {
    primary: "Conduct field testing in underserved communities",
    details: [
      "Deploy pilot program with 200+ participants across rural regions",
      "Measure impact on medication adherence and appointment attendance",
      "Gather qualitative feedback through interviews and surveys",
      "Validate usability across diverse age groups and literacy levels"
    ]
  },
  {
    primary: "Analyze quantitative and qualitative outcomes",
    details: [
      "Statistical analysis of health outcome improvements",
      "Comparative studies against traditional paper-based tracking",
      "User satisfaction and perceived value assessment",
      "Identification of barriers to adoption and usage patterns"
    ]
  },
  {
    primary: "Develop scalable deployment framework",
    details: [
      "Create community health worker training curriculum",
      "Design sustainability model for long-term maintenance",
      "Establish partnerships with local healthcare providers",
      "Prepare open-source release for broader adoption"
    ]
  }
];

const Objectives = () => {
  return (
    <div className="font-body">
      <PageSection
        title="Research Objectives"
        subtitle="Clearly defined goals driving the Digital Health Diary project"
      >
        <div className="max-w-4xl mx-auto space-y-8">
          <Card className="border-l-4 border-l-primary bg-accent/50">
            <CardHeader>
              <CardTitle className="font-heading flex items-center gap-2">
                <Target className="h-6 w-6 text-primary" />
                Primary Goal
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-foreground leading-relaxed">
                To develop, deploy, and validate an offline-first digital health diary that significantly 
                improves healthcare access, health literacy, and clinical outcomes for underserved populations 
                in low-connectivity environments.
              </p>
            </CardContent>
          </Card>

          <div className="space-y-6">
            {objectives.map((objective, index) => (
              <Card key={index} className="border-border hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="font-heading text-xl flex items-start gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                      {index + 1}
                    </span>
                    <span className="pt-1">{objective.primary}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 ml-11">
                    {objective.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-primary text-primary-foreground">
            <CardHeader>
              <CardTitle className="font-heading">Success Criteria</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" />
                <span>≥60% improvement in medication adherence rates</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" />
                <span>≥40% reduction in missed appointments</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" />
                <span>≥80% user satisfaction score (System Usability Scale)</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" />
                <span>≥90% feature availability in offline mode</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" />
                <span>Zero critical security or privacy vulnerabilities</span>
              </p>
            </CardContent>
          </Card>
        </div>
      </PageSection>
    </div>
  );
};

export default Objectives;

import PageSection from "@/components/PageSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Database, Users, FlaskConical, BarChart3, FileText } from "lucide-react";

const Methodology = () => {
  return (
    <div className="font-body">
      <PageSection
        title="Research Methodology"
        subtitle="A mixed-methods approach combining software development, field deployment, and rigorous analysis"
      >
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Architecture Diagram Placeholder */}
          <Card className="border-primary">
            <CardHeader className="bg-accent">
              <CardTitle className="font-heading">System Architecture</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="bg-muted rounded-lg p-8 min-h-[300px] flex items-center justify-center border-2 border-dashed border-border">
                <div className="text-center space-y-4">
                  <Code className="h-16 w-16 text-primary mx-auto" />
                  <p className="text-muted-foreground max-w-md">
                    <strong>Architecture Diagram:</strong> Progressive Web App → Local Storage (IndexedDB) 
                    → Service Worker (Offline Sync) → Optional Cloud Backend (Firebase/Supabase) → 
                    Healthcare Provider Portal
                  </p>
                  <p className="text-sm text-muted-foreground italic">
                    [Diagram showing data flow: User Device ↔ Local Database ↔ Sync Queue ↔ Cloud (when available)]
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Technical Implementation */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-heading flex items-center gap-2">
                  <Code className="h-5 w-5 text-primary" />
                  Technical Stack
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <p className="font-semibold text-foreground">Frontend:</p>
                  <p className="text-muted-foreground">React.js, TypeScript, Tailwind CSS, PWA</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Offline Storage:</p>
                  <p className="text-muted-foreground">IndexedDB, Dexie.js, Service Workers</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Backend (Optional):</p>
                  <p className="text-muted-foreground">Firebase/Supabase, REST API, End-to-end encryption</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Analytics:</p>
                  <p className="text-muted-foreground">Local event logging, Privacy-preserving metrics</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Accessibility:</p>
                  <p className="text-muted-foreground">ARIA labels, Screen reader support, Voice input (Web Speech API)</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-heading flex items-center gap-2">
                  <Database className="h-5 w-5 text-primary" />
                  Data Architecture
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <p className="font-semibold text-foreground">Local-First Model:</p>
                  <p className="text-muted-foreground">All CRUD operations happen locally first, ensuring zero-latency interactions</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Sync Strategy:</p>
                  <p className="text-muted-foreground">Background sync queue with conflict resolution (last-write-wins or CRDT)</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Data Models:</p>
                  <p className="text-muted-foreground">VitalSigns, Symptoms, Medications, Appointments, HealthReports</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Encryption:</p>
                  <p className="text-muted-foreground">AES-256 for local storage, TLS 1.3 for data in transit</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Backup & Export:</p>
                  <p className="text-muted-foreground">JSON export, PDF health reports, QR codes for quick sharing</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Research Methods */}
          <Card>
            <CardHeader>
              <CardTitle className="font-heading flex items-center gap-2">
                <FlaskConical className="h-5 w-5 text-primary" />
                Research Design & Data Collection
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-semibold text-primary mb-2">Phase 1: Requirements Gathering (3 months)</h4>
                <ul className="space-y-1 text-muted-foreground text-sm ml-4 list-disc">
                  <li>Ethnographic studies in 5 rural communities</li>
                  <li>Semi-structured interviews with 50 community members and 15 healthcare workers</li>
                  <li>Analysis of existing health tracking practices (paper diaries, memory-based recall)</li>
                  <li>Technology access and digital literacy assessment</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-primary mb-2">Phase 2: Development & Iteration (6 months)</h4>
                <ul className="space-y-1 text-muted-foreground text-sm ml-4 list-disc">
                  <li>Agile development sprints with continuous user feedback</li>
                  <li>Usability testing with representative users (n=30)</li>
                  <li>Performance optimization for low-end Android devices</li>
                  <li>Security audits and penetration testing</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-primary mb-2">Phase 3: Pilot Deployment (6 months)</h4>
                <ul className="space-y-1 text-muted-foreground text-sm ml-4 list-disc">
                  <li><strong>Sample:</strong> 200 participants across 3 rural regions (India, Kenya, Peru)</li>
                  <li><strong>Design:</strong> Randomized controlled trial with control group (paper diaries)</li>
                  <li><strong>Duration:</strong> 6-month intervention with monthly check-ins</li>
                  <li><strong>Training:</strong> Community health workers trained to onboard participants</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-primary mb-2">Phase 4: Data Analysis (3 months)</h4>
                <ul className="space-y-1 text-muted-foreground text-sm ml-4 list-disc">
                  <li><strong>Quantitative:</strong> Statistical analysis (t-tests, regression) of adherence, appointment attendance, health outcomes</li>
                  <li><strong>Qualitative:</strong> Thematic analysis of user interviews and feedback</li>
                  <li><strong>Mixed Methods:</strong> Triangulation to validate findings across data sources</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Evaluation Metrics */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-heading flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Quantitative Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p className="text-muted-foreground">• Medication adherence rate (% doses taken on time)</p>
                <p className="text-muted-foreground">• Appointment attendance rate</p>
                <p className="text-muted-foreground">• Health outcome indicators (blood pressure control, glucose levels)</p>
                <p className="text-muted-foreground">• App usage frequency and feature adoption</p>
                <p className="text-muted-foreground">• Data entry completeness and accuracy</p>
                <p className="text-muted-foreground">• System Usability Scale (SUS) scores</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-heading flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Qualitative Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p className="text-muted-foreground">• User-reported value and satisfaction</p>
                <p className="text-muted-foreground">• Perceived ease of use and learning curve</p>
                <p className="text-muted-foreground">• Impact on patient-provider communication</p>
                <p className="text-muted-foreground">• Barriers to adoption and usage</p>
                <p className="text-muted-foreground">• Cultural acceptability and trust</p>
                <p className="text-muted-foreground">• Suggestions for improvement</p>
              </CardContent>
            </Card>
          </div>

          {/* Ethical Considerations */}
          <Card className="border-l-4 border-l-primary">
            <CardHeader>
              <CardTitle className="font-heading flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Ethical Considerations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-foreground">
              <p>
                <strong>Informed Consent:</strong> All participants provided written or verbal informed consent 
                in their native language, with clear explanation of data usage and privacy protections.
              </p>
              <p>
                <strong>Data Privacy:</strong> No personally identifiable information collected without explicit 
                consent. All data encrypted and stored locally by default.
              </p>
              <p>
                <strong>Equitable Access:</strong> Devices provided to participants without personal smartphones. 
                Training and ongoing support ensured to minimize digital divide effects.
              </p>
              <p>
                <strong>Community Involvement:</strong> Co-design approach with community stakeholders ensuring 
                cultural sensitivity and local relevance.
              </p>
              <p>
                <strong>IRB Approval:</strong> Study approved by institutional review boards at participating 
                institutions (Protocol #IRB-2024-DHD-001).
              </p>
            </CardContent>
          </Card>
        </div>
      </PageSection>
    </div>
  );
};

export default Methodology;

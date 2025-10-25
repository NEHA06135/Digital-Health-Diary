import PageSection from "@/components/PageSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Smartphone, ExternalLink, Video, QrCode } from "lucide-react";

const Demo = () => {
  return (
    <div className="font-body">
      <PageSection
        title="System Demo"
        subtitle="Interactive prototype and visual walkthrough of the Digital Health Diary"
      >
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Demo Video Placeholder */}
          <Card className="border-primary">
            <CardHeader className="bg-accent">
              <CardTitle className="font-heading flex items-center gap-2">
                <Video className="h-5 w-5 text-primary" />
                Demo Walkthrough Video
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="bg-muted rounded-lg aspect-video flex items-center justify-center border-2 border-dashed border-border">
                <div className="text-center space-y-4 p-8">
                  <Video className="h-20 w-20 text-primary mx-auto" />
                  <p className="text-foreground font-medium">
                    5-Minute Demo Video
                  </p>
                  <p className="text-sm text-muted-foreground max-w-md">
                    Comprehensive walkthrough showing: user onboarding → adding vital signs → 
                    symptom logging → medication reminders → offline functionality → health report 
                    generation → cloud sync when online
                  </p>
                  <Button className="mt-4">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Watch Video (YouTube/Vimeo)
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Screenshot Placeholders */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-heading text-lg">Dashboard View</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-muted rounded-lg aspect-[9/16] flex items-center justify-center border border-border">
                  <div className="text-center p-4">
                    <Smartphone className="h-16 w-16 text-primary mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                      Screenshot: Main dashboard showing health metrics overview, 
                      upcoming appointments, and medication reminders
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-heading text-lg">Vital Signs Entry</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-muted rounded-lg aspect-[9/16] flex items-center justify-center border border-border">
                  <div className="text-center p-4">
                    <Smartphone className="h-16 w-16 text-primary mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                      Screenshot: Simple form for logging blood pressure, temperature, 
                      glucose with voice input button
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-heading text-lg">Medication Tracker</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-muted rounded-lg aspect-[9/16] flex items-center justify-center border border-border">
                  <div className="text-center p-4">
                    <Smartphone className="h-16 w-16 text-primary mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                      Screenshot: Medication list with dosage schedules, 
                      adherence streak, and reminder notifications
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-heading text-lg">Health Report</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-muted rounded-lg aspect-[9/16] flex items-center justify-center border border-border">
                  <div className="text-center p-4">
                    <Smartphone className="h-16 w-16 text-primary mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                      Screenshot: Generated PDF report with charts, 
                      exportable via QR code or shareable link
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Live Demo Access */}
          <Card className="bg-primary text-primary-foreground">
            <CardHeader>
              <CardTitle className="font-heading flex items-center gap-2">
                <Smartphone className="h-6 w-6" />
                Try the Interactive Demo
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                Access the working prototype on any device. No installation required - 
                it's a Progressive Web App that works in your browser.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-center">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Open Demo App
                </Button>
                <span className="text-sm">or scan QR code →</span>
                <div className="bg-white p-4 rounded-lg">
                  <QrCode className="h-24 w-24 text-primary" />
                </div>
              </div>
              <p className="text-sm opacity-90">
                <strong>Demo Credentials:</strong> Username: <code>demo_user</code> | 
                Password: <code>demo2024</code>
              </p>
            </CardContent>
          </Card>

          {/* Feature Highlights */}
          <Card>
            <CardHeader>
              <CardTitle className="font-heading">Key Features Demonstrated</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="space-y-2">
                  <h4 className="font-semibold text-primary">Core Functionality</h4>
                  <ul className="space-y-1 text-muted-foreground ml-4 list-disc">
                    <li>Offline-first data entry and viewing</li>
                    <li>Voice input for accessibility</li>
                    <li>Multilingual interface (EN, HI, ES, FR)</li>
                    <li>Simple, large-button navigation</li>
                    <li>Dark mode for low-light conditions</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-primary">Health Tracking</h4>
                  <ul className="space-y-1 text-muted-foreground ml-4 list-disc">
                    <li>Vital signs (BP, temp, glucose, weight)</li>
                    <li>Symptom diary with severity scales</li>
                    <li>Medication schedules and reminders</li>
                    <li>Appointment calendar with alerts</li>
                    <li>Photo attachments (prescriptions, wounds)</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-primary">Data Management</h4>
                  <ul className="space-y-1 text-muted-foreground ml-4 list-disc">
                    <li>Local storage with device encryption</li>
                    <li>Background sync when online</li>
                    <li>Export to PDF/JSON</li>
                    <li>QR code sharing for providers</li>
                    <li>Data backup and restore</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-primary">Analytics & Insights</h4>
                  <ul className="space-y-1 text-muted-foreground ml-4 list-disc">
                    <li>Trend visualization (charts/graphs)</li>
                    <li>Adherence streak tracking</li>
                    <li>Health score calculation</li>
                    <li>Personalized insights</li>
                    <li>Progress towards health goals</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </PageSection>
    </div>
  );
};

export default Demo;

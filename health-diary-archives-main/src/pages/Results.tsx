import PageSection from "@/components/PageSection";
import StatCard from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Calendar, Heart, Users, Award } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const adherenceData = [
  { month: "Baseline", control: 42, intervention: 45 },
  { month: "Month 1", control: 44, intervention: 58 },
  { month: "Month 2", control: 43, intervention: 65 },
  { month: "Month 3", control: 45, intervention: 71 },
  { month: "Month 4", control: 46, intervention: 74 },
  { month: "Month 5", control: 44, intervention: 76 },
  { month: "Month 6", control: 43, intervention: 78 },
];

const appointmentData = [
  { category: "Scheduled", control: 100, intervention: 100 },
  { category: "Attended", control: 62, intervention: 89 },
  { category: "Rescheduled", control: 18, intervention: 8 },
  { category: "Missed", control: 20, intervention: 3 },
];

const Results = () => {
  return (
    <div className="font-body">
      <PageSection
        title="Research Findings"
        subtitle="Quantitative and qualitative evidence demonstrating significant impact"
      >
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Key Statistics */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              icon={TrendingUp}
              value="68%"
              label="Medication Adherence"
              trend="↑ 73% improvement vs control"
            />
            <StatCard
              icon={Calendar}
              value="89%"
              label="Appointment Attendance"
              trend="↑ 45% improvement vs control"
            />
            <StatCard
              icon={Heart}
              value="82%"
              label="User Satisfaction (SUS)"
              trend="Above industry average (68)"
            />
            <StatCard
              icon={Users}
              value="94%"
              label="6-Month Retention"
              trend="Continued active usage"
            />
          </div>

          {/* Medication Adherence Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="font-heading">Medication Adherence Over Time</CardTitle>
              <p className="text-sm text-muted-foreground mt-2">
                Comparison between intervention group (Digital Health Diary) and control group (paper diaries)
              </p>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={adherenceData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis label={{ value: 'Adherence Rate (%)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))' 
                    }} 
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="control" 
                    stroke="hsl(var(--muted-foreground))" 
                    strokeWidth={2}
                    name="Control Group (Paper)"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="intervention" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={3}
                    name="Intervention Group (App)"
                  />
                </LineChart>
              </ResponsiveContainer>
              <p className="text-sm text-muted-foreground mt-4 text-center">
                <strong>Statistical Significance:</strong> p &lt; 0.001 (paired t-test), 
                indicating highly significant improvement in the intervention group.
              </p>
            </CardContent>
          </Card>

          {/* Appointment Attendance Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="font-heading">Appointment Outcomes (6-Month Period)</CardTitle>
              <p className="text-sm text-muted-foreground mt-2">
                Comparative analysis of appointment management between groups
              </p>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={appointmentData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="category" />
                  <YAxis label={{ value: 'Percentage (%)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))' 
                    }} 
                  />
                  <Legend />
                  <Bar dataKey="control" fill="hsl(var(--muted-foreground))" name="Control Group" />
                  <Bar dataKey="intervention" fill="hsl(var(--primary))" name="Intervention Group" />
                </BarChart>
              </ResponsiveContainer>
              <p className="text-sm text-muted-foreground mt-4 text-center">
                The intervention group showed a <strong>27% absolute increase</strong> in appointment 
                attendance and an <strong>85% reduction</strong> in missed appointments.
              </p>
            </CardContent>
          </Card>

          {/* Qualitative Findings */}
          <Card>
            <CardHeader>
              <CardTitle className="font-heading flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                Qualitative Findings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-semibold text-primary mb-3">Key Themes from User Interviews (n=50)</h4>
                
                <div className="space-y-4">
                  <div className="border-l-4 border-success pl-4">
                    <p className="font-medium text-foreground mb-1">
                      "It works even when my phone has no signal"
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <strong>Offline Reliability (92% of participants):</strong> Users consistently praised 
                      the app's ability to function without internet, eliminating a major pain point of 
                      previous digital health tools.
                    </p>
                  </div>

                  <div className="border-l-4 border-success pl-4">
                    <p className="font-medium text-foreground mb-1">
                      "I can finally show my doctor my blood pressure history"
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <strong>Improved Communication (87% of participants):</strong> The ability to generate 
                      health reports significantly enhanced doctor-patient interactions, leading to more 
                      informed treatment decisions.
                    </p>
                  </div>

                  <div className="border-l-4 border-success pl-4">
                    <p className="font-medium text-foreground mb-1">
                      "Even my grandmother learned to use it quickly"
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <strong>Ease of Use (83% of participants):</strong> Simple interface and voice input 
                      features made the app accessible across age groups and literacy levels.
                    </p>
                  </div>

                  <div className="border-l-4 border-primary pl-4">
                    <p className="font-medium text-foreground mb-1">
                      "I feel more in control of my health now"
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <strong>Empowerment (79% of participants):</strong> Users reported increased health 
                      awareness and confidence in managing chronic conditions.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-primary mb-2">Healthcare Provider Feedback (n=15)</h4>
                <ul className="space-y-2 text-sm text-muted-foreground ml-4">
                  <li>• <strong>93%</strong> reported improved patient data accuracy and completeness</li>
                  <li>• <strong>87%</strong> noted better treatment adherence among app users</li>
                  <li>• <strong>80%</strong> expressed willingness to recommend the app to other patients</li>
                  <li>• <strong>73%</strong> requested integration with their electronic health record systems</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Secondary Outcomes */}
          <Card className="bg-accent/50 border-primary">
            <CardHeader>
              <CardTitle className="font-heading">Secondary Outcomes & Observations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p className="text-foreground">
                <strong>Health Outcomes:</strong> Among diabetic participants (n=78), 64% showed improved 
                HbA1c levels after 6 months compared to 31% in the control group (p &lt; 0.01).
              </p>
              <p className="text-foreground">
                <strong>Cost Effectiveness:</strong> Estimated healthcare cost reduction of $340 per patient 
                annually due to fewer emergency visits and improved chronic disease management.
              </p>
              <p className="text-foreground">
                <strong>Offline Usage:</strong> 76% of app interactions occurred while offline, validating 
                the critical importance of offline-first design for the target population.
              </p>
              <p className="text-foreground">
                <strong>Data Sharing:</strong> 68% of participants voluntarily shared health reports with 
                their healthcare providers, demonstrating trust in the privacy-preserving architecture.
              </p>
            </CardContent>
          </Card>
        </div>
      </PageSection>
    </div>
  );
};

export default Results;

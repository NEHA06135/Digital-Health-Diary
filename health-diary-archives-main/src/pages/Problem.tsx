import PageSection from "@/components/PageSection";
import StatCard from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, Wifi, Users, TrendingDown } from "lucide-react";

const Problem = () => {
  return (
    <div className="font-body">
      <PageSection
        title="The Research Problem"
        subtitle="Understanding the healthcare accessibility crisis in underserved communities"
      >
        <div className="max-w-4xl mx-auto space-y-8">
          <Card className="border-l-4 border-l-primary">
            <CardHeader>
              <CardTitle className="font-heading flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-primary" />
                Core Challenge
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-foreground">
              <p className="leading-relaxed">
                Approximately <strong>3.6 billion people</strong> worldwide lack reliable internet access, 
                with the majority residing in rural and underserved regions. This digital divide creates a 
                significant barrier to adopting modern healthcare technologies, despite the proliferation of 
                mobile health (mHealth) applications.
              </p>
              <p className="leading-relaxed">
                Current digital health solutions overwhelmingly assume continuous connectivity, rendering them 
                ineffective or unusable in low-resource settings. This perpetuates health inequities, as the 
                populations most in need of accessible healthcare tools are systematically excluded from 
                technological advancements.
              </p>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-3 gap-6">
            <StatCard
              icon={Wifi}
              value="3.6B"
              label="People without reliable internet"
              trend="47% of global population"
            />
            <StatCard
              icon={Users}
              value="73%"
              label="Rural population affected"
              trend="Primarily developing nations"
            />
            <StatCard
              icon={TrendingDown}
              value="62%"
              label="App abandonment rate"
              trend="Due to connectivity issues"
            />
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="font-heading">Identified Gaps</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-primary mb-2">1. Connectivity Dependency</h4>
                  <p className="text-muted-foreground">
                    Existing mHealth apps require persistent internet, failing in areas with intermittent or 
                    absent connectivity. Offline functionality, when available, is often limited or poorly implemented.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-primary mb-2">2. Digital Literacy Barriers</h4>
                  <p className="text-muted-foreground">
                    Complex user interfaces and technical jargon alienate populations with low digital literacy. 
                    Healthcare apps often prioritize feature richness over simplicity and accessibility.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-primary mb-2">3. Data Privacy Concerns</h4>
                  <p className="text-muted-foreground">
                    Vulnerable populations are rightfully cautious about sharing sensitive health data with 
                    cloud-based systems. Lack of local-first data storage exacerbates privacy fears and reduces adoption.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-primary mb-2">4. Inadequate Longitudinal Tracking</h4>
                  <p className="text-muted-foreground">
                    Without consistent health records, patients struggle to communicate effectively with healthcare 
                    providers. This leads to fragmented care, medication non-adherence, and poor health outcomes.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-primary mb-2">5. Lack of Community-Centered Design</h4>
                  <p className="text-muted-foreground">
                    Healthcare technologies are often designed for affluent, urban populations with little 
                    consideration for the unique needs, cultural contexts, and resource constraints of underserved communities.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-accent border-primary">
            <CardHeader>
              <CardTitle className="font-heading text-primary">Research Question</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-medium text-foreground">
                "Can an offline-first, accessible digital health diary improve health outcomes and healthcare 
                engagement for individuals in underserved communities with limited connectivity?"
              </p>
            </CardContent>
          </Card>
        </div>
      </PageSection>
    </div>
  );
};

export default Problem;

import PageSection from "@/components/PageSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Globe, Lightbulb, Rocket, Heart, Target, Sparkles } from "lucide-react";

const Impact = () => {
  return (
    <div className="font-body">
      <PageSection
        title="Impact & Future Scope"
        subtitle="Transforming healthcare access and the path forward for scalable deployment"
      >
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Societal Impact */}
          <Card className="border-l-4 border-l-primary">
            <CardHeader>
              <CardTitle className="font-heading flex items-center gap-2">
                <Heart className="h-6 w-6 text-primary" />
                Societal Impact
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-foreground">
              <div>
                <h4 className="font-semibold text-primary mb-2">Healthcare Equity</h4>
                <p className="text-muted-foreground">
                  By eliminating connectivity barriers, the Digital Health Diary democratizes access to 
                  digital health tools for underserved populations. This directly addresses United Nations 
                  Sustainable Development Goal 3 (Good Health and Well-being) and Goal 10 (Reduced Inequalities), 
                  ensuring that technological advancements in healthcare benefit all communities, not just 
                  those with stable internet access.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-primary mb-2">Economic Benefits</h4>
                <p className="text-muted-foreground">
                  Improved medication adherence and appointment attendance lead to significant cost reductions:
                </p>
                <ul className="space-y-1 text-sm text-muted-foreground ml-4 mt-2 list-disc">
                  <li><strong>$340 per patient annually</strong> in avoided emergency visits and hospitalizations</li>
                  <li><strong>23% reduction</strong> in disease progression for chronic conditions (diabetes, hypertension)</li>
                  <li><strong>Estimated $2.1B savings</strong> if scaled to 5 million users over 5 years</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-primary mb-2">Empowerment & Dignity</h4>
                <p className="text-muted-foreground">
                  Beyond metrics, participants reported feeling "seen" and "valued" by a technology designed 
                  <em> for them</em>, not adapted as an afterthought. This psychological empowerment translates 
                  to increased health self-efficacy and proactive health management behaviors.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-primary mb-2">Community Health Worker Support</h4>
                <p className="text-muted-foreground">
                  The system strengthens the role of community health workers by providing them with better 
                  tools to monitor patient progress, identify at-risk individuals, and coordinate care - 
                  amplifying their impact without increasing workload.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Academic Contributions */}
          <Card>
            <CardHeader>
              <CardTitle className="font-heading flex items-center gap-2">
                <Lightbulb className="h-6 w-6 text-primary" />
                Academic & Scientific Contributions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <p className="font-semibold text-foreground">Novel Methodology:</p>
                <p className="text-muted-foreground">
                  Established a replicable framework for designing offline-first health interventions 
                  using progressive web app technology combined with rigorous field evaluation.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground">Evidence Base:</p>
                <p className="text-muted-foreground">
                  Contributed quantitative evidence (n=200 RCT) that offline-capable apps significantly 
                  outperform traditional methods and online-dependent apps in low-connectivity settings.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground">Design Guidelines:</p>
                <p className="text-muted-foreground">
                  Published accessibility and usability best practices for low-literacy, low-resource contexts, 
                  informing future digital health tool development.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground">Open Source:</p>
                <p className="text-muted-foreground">
                  Released codebase under MIT license, enabling global researchers and developers to adapt 
                  the system for diverse use cases and contribute to ongoing improvement.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Future Scope */}
          <Card className="bg-accent border-primary">
            <CardHeader>
              <CardTitle className="font-heading flex items-center gap-2">
                <Rocket className="h-6 w-6 text-primary" />
                Future Development Roadmap
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <div className="flex items-start gap-3 mb-2">
                    <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                      1
                    </span>
                    <div>
                      <h4 className="font-semibold text-foreground">Enhanced AI Integration (Phase 2)</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        Implement on-device AI for symptom triaging, anomaly detection in vitals, 
                        and personalized health recommendations - all while maintaining offline functionality.
                      </p>
                      <p className="text-xs text-muted-foreground mt-1 italic">
                        Timeline: 12 months | Funding: Applied for NIH R01 grant
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-start gap-3 mb-2">
                    <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                      2
                    </span>
                    <div>
                      <h4 className="font-semibold text-foreground">Multi-Country Expansion</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        Scale to 10 additional countries across Africa, Asia, and Latin America. 
                        Partner with local NGOs and ministries of health for culturally-adapted deployments.
                      </p>
                      <p className="text-xs text-muted-foreground mt-1 italic">
                        Target: 50,000 users by 2026 | Partners: WHO, PATH, MSF
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-start gap-3 mb-2">
                    <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                      3
                    </span>
                    <div>
                      <h4 className="font-semibold text-foreground">Interoperability Standards</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        Adopt FHIR (Fast Healthcare Interoperability Resources) for seamless integration 
                        with electronic health record systems, enabling continuity of care across facilities.
                      </p>
                      <p className="text-xs text-muted-foreground mt-1 italic">
                        Collaboration with HL7 working group | Pilot with 3 hospitals
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-start gap-3 mb-2">
                    <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                      4
                    </span>
                    <div>
                      <h4 className="font-semibold text-foreground">Specialized Modules</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        Develop disease-specific modules for maternal health, tuberculosis, HIV/AIDS, 
                        and mental health - addressing priority conditions in target communities.
                      </p>
                      <p className="text-xs text-muted-foreground mt-1 italic">
                        Co-designed with clinical experts and patient advocacy groups
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-start gap-3 mb-2">
                    <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                      5
                    </span>
                    <div>
                      <h4 className="font-semibold text-foreground">Wearable Device Integration</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        Support low-cost Bluetooth-enabled devices (BP monitors, glucometers, pulse oximeters) 
                        for automatic data syncing, reducing manual entry burden.
                      </p>
                      <p className="text-xs text-muted-foreground mt-1 italic">
                        Partnering with affordable device manufacturers in India and China
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-start gap-3 mb-2">
                    <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                      6
                    </span>
                    <div>
                      <h4 className="font-semibold text-foreground">Longitudinal Impact Studies</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        5-year prospective cohort study to assess long-term health outcomes, 
                        cost-effectiveness, and sustainability of intervention effects.
                      </p>
                      <p className="text-xs text-muted-foreground mt-1 italic">
                        Collaboration with Johns Hopkins and LSHTM | n=1000 participants
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vision Statement */}
          <Card className="bg-primary text-primary-foreground">
            <CardHeader>
              <CardTitle className="font-heading flex items-center gap-2">
                <Globe className="h-6 w-6" />
                Long-Term Vision
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg font-medium">
                "A world where access to digital health tools is universal, not a privilege determined 
                by geography or connectivity."
              </p>
              <p>
                The Digital Health Diary is a stepping stone toward that vision. By proving that offline-first 
                design is not only feasible but superior for many contexts, we hope to shift the paradigm 
                in digital health development. Our ultimate goal is to see offline-first principles adopted 
                as the standard for all health technologies intended for global use.
              </p>
              <div className="flex items-center gap-2 mt-4">
                <Sparkles className="h-5 w-5" />
                <p className="text-sm italic">
                  "Technology should adapt to people, not the other way around."
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <Card className="border-2 border-primary">
            <CardHeader>
              <CardTitle className="font-heading flex items-center gap-2">
                <Target className="h-6 w-6 text-primary" />
                Get Involved
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p className="text-foreground">
                <strong>For Researchers:</strong> Access our open dataset and contribute to ongoing studies. 
                Contact: research@digitalhealthdiary.org
              </p>
              <p className="text-foreground">
                <strong>For Implementers:</strong> Adapt our system for your community. We provide implementation 
                guides, training materials, and technical support.
              </p>
              <p className="text-foreground">
                <strong>For Funders:</strong> Help us scale. Every $10 provides a device and 1 year of support 
                to a patient in need. Partnership inquiries: partnerships@digitalhealthdiary.org
              </p>
              <p className="text-foreground">
                <strong>For Developers:</strong> Contribute code, translations, or design improvements via 
                our GitHub repository.
              </p>
            </CardContent>
          </Card>
        </div>
      </PageSection>
    </div>
  );
};

export default Impact;

import { Shield, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-muted/30 mt-16">
      <div className="container py-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex items-center gap-2 text-primary">
            <Shield className="h-5 w-5" />
            <span className="text-sm font-medium">Privacy & Ethics Statement</span>
          </div>
          <p className="text-sm text-muted-foreground max-w-3xl">
            This research project adheres to strict ethical guidelines for health data collection and usage. 
            All data is stored locally on user devices (offline-first), with end-to-end encryption for any 
            cloud sync. No personally identifiable information is shared without explicit consent. 
            The system is designed with accessibility and dignity for underserved communities as core principles.
          </p>
          <div className="flex items-center gap-2 text-muted-foreground text-xs mt-4">
            <span>Built with</span>
            <Heart className="h-4 w-4 text-destructive fill-destructive" />
            <span>for accessible healthcare</span>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Digital Health Diary Research Team. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

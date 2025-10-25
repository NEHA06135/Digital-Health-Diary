import { ReactNode } from "react";

interface PageSectionProps {
  children: ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
}

const PageSection = ({ children, className = "", title, subtitle }: PageSectionProps) => {
  return (
    <section className={`py-12 ${className}`}>
      <div className="container">
        {(title || subtitle) && (
          <div className="text-center mb-12">
            {title && (
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
};

export default PageSection;

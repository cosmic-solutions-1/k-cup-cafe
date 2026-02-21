interface PageHeaderProps {
  label: string;
  title: string;
  subtitle?: string;
  backgroundImage?: string;
}

const PageHeader = ({ label, title, subtitle, backgroundImage }: PageHeaderProps) => {
  return (
    <div
      className="relative h-72 md:h-80 flex items-end justify-center overflow-hidden pt-16 pb-10"
      style={backgroundImage ? { backgroundImage: `url(${backgroundImage})`, backgroundSize: "cover", backgroundPosition: "center" } : {}}
    >
      {backgroundImage && <div className="absolute inset-0 bg-coffee-dark/65" />}
      {!backgroundImage && <div className="absolute inset-0 bg-primary/90" />}
      <div className="relative z-10 text-center px-6 max-w-2xl animate-fade-up">
        <p className="font-body text-xs uppercase tracking-[0.35em] text-warm-gold mb-3">{label}</p>
        <h1 className="font-display text-4xl md:text-5xl font-bold italic text-primary-foreground mb-4 text-shadow-hero">
          {title}
        </h1>
        {subtitle && (
          <p className="font-body text-sm text-primary-foreground/75 max-w-md mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

export default PageHeader;

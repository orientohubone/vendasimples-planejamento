import { ReactNode } from "react";

interface SectionCardProps {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  imagePosition?: "left" | "right";
  children: ReactNode;
}

export default function SectionCard({
  id,
  title,
  subtitle,
  image,
  imageAlt,
  imagePosition = "right",
  children,
}: SectionCardProps) {
  const isImageLeft = imagePosition === "left";

  return (
    <section id={id} className="py-16 lg:py-24 border-b border-border last:border-b-0">
      <div className="container mx-auto px-4">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${isImageLeft ? "lg:grid-cols-2" : ""}`}>
          {/* Image - Left or Right */}
          {isImageLeft && (
            <div className="relative order-2 lg:order-1">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent rounded-2xl blur-3xl"></div>
              <img
                src={image}
                alt={imageAlt}
                className="relative z-10 rounded-2xl shadow-xl w-full h-auto object-cover"
              />
            </div>
          )}

          {/* Content */}
          <div className={`flex flex-col gap-6 ${isImageLeft ? "order-1 lg:order-2" : ""}`}>
            <div className="space-y-2">
              <p className="text-sm font-semibold text-primary uppercase tracking-wide">Estratégia</p>
              <h2 
                className="text-3xl lg:text-4xl font-bold text-foreground leading-tight"
                style={{ fontFamily: "Poppins" }}
              >
                {title}
              </h2>
              <p className="text-lg text-muted-foreground">{subtitle}</p>
            </div>

            <div className="prose prose-sm max-w-none text-foreground space-y-4">
              {children}
            </div>
          </div>

          {/* Image - Right */}
          {!isImageLeft && (
            <div className="relative hidden lg:block">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent rounded-2xl blur-3xl"></div>
              <img
                src={image}
                alt={imageAlt}
                className="relative z-10 rounded-2xl shadow-xl w-full h-auto object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-white py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="flex flex-col gap-6 z-10">
            <div className="space-y-4">
              <h1 
                className="text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground leading-tight" 
                style={{ fontFamily: "Poppins" }}
              >
                Planejamento Estratégico de Marketing
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Transforme a presença digital do <span className="font-semibold text-primary">VendaSimples</span> com estratégias comprovadas de branding, SEO, conteúdo e tráfego pago.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#analise"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all"
              >
                Explorar Estratégia
                <ArrowRight size={20} />
              </a>
              <a
                href="https://vendasimples.com.br"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-all"
              >
                Visitar VendaSimples
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent rounded-2xl blur-3xl"></div>
            <img
              src="https://private-us-east-1.manuscdn.com/sessionFile/3WCyuL15NvjhoWVOYPAhRX/sandbox/PzV1kfhFPTnR7247CN5OOF-img-1_1770037228000_na1fn_aGVyby1tYXJrZXRpbmctc3RyYXRlZ3k.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvM1dDeXVMMTVOdmpob1dWT1lQQWhSWC9zYW5kYm94L1B6VjFrZmhGUFRuUjcyNDdDTjVPT0YtaW1nLTFfMTc3MDAzNzIyODAwMF9uYTFmbl9hR1Z5YnkxdFlYSnJaWFJwYm1jdGMzUnlZWFJsWjNrLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=kcxnWQ0neTDUPiAE~jxiApazy-Rn33XssB6kMERtunKfcM~CLtp-0et3MYumdR67~OEBfNxFwSnxec~251n1zVWSG7kTelYOjv19-acGBvrfykSi~TbiXUjuCOGFSUFqw7lvf7UUf4u9zFUz~DY5W60G3Hf7kkNaa6X5rHt4zvYcIbfMHLGFBaotifg7LysOVBbxzxspE4oHn9KEeO5qc4JBe0ALVRprMSt3ns9ta2Ob-3xVsGNOmF4I1rTIM~VjL44D2CHYXU28U3XB080BDTXIaCPhlJyGvVf~KuKKWZKboXGNaELru67P2qQ6xr3fc7MjZd28FQLB8BinvReoWA__"
              alt="Marketing Strategy Dashboard"
              className="relative z-10 rounded-2xl shadow-2xl w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10"></div>
    </section>
  );
}

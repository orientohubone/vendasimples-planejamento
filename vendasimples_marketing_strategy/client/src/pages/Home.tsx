import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SectionCard from "@/components/SectionCard";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />

      {/* Análise do Cenário Atual */}
      <SectionCard
        id="analise"
        title="Análise do Cenário Atual"
        subtitle="Compreensão profunda dos canais digitais e posicionamento competitivo"
        image="https://private-us-east-1.manuscdn.com/sessionFile/3WCyuL15NvjhoWVOYPAhRX/sandbox/PzV1kfhFPTnR7247CN5OOF-img-2_1770037226000_na1fn_YnJhbmRpbmctc3RyYXRlZ3k.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvM1dDeXVMMTVOdmpob1dWT1lQQWhSWC9zYW5kYm94L1B6VjFrZmhGUFRuUjcyNDdDTjVPT0YtaW1nLTJfMTc3MDAzNzIyNjAwMF9uYTFmbl9ZbkpoYm1ScGJtY3RjM1J5WVhSbFozay5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=D9pDF2rYvnLHXj8DGkNxsJJMMpzZw07PeWE~G6zRII3jJ63xik8Ke04us5OzD7UlriZustKJNgfBEEVT83BqfV0oqUF57nIeSdpzULxJKehPyrjVwMui5Mpe1oew64dr05gQD29Xuq7L-0d6d17OwT82AAnDDo2OE2iTFCP7UF5fUzRU3ABhRNxoyjYUiTnz0J1eVvMuyGSkMXsS0zMVPt4MdrCiEb-Z9loYFr-D0Zt-vQRXvIDO9EqAK~~Q3lWL8LCcyhNHJy3hRUsfNlghZl7eEPAmxocsU8YoUgcXijstsuMTAmYO~4Svm90pWf5gQNgq1esvAl3FnoMQ9Mdm6g__"
        imageAlt="Branding Strategy"
        imagePosition="right"
      >
        <p>
          O VendaSimples mantém uma presença digital através de seu website oficial, canal no YouTube, perfil no Instagram e listagem no Google Meu Negócio. A análise revela oportunidades significativas de otimização em SEO de conteúdo, engajamento em redes sociais e fortalecimento da prova social.
        </p>
        <p>
          No mercado competitivo de ERPs para pequenas empresas, o VendaSimples se posiciona de forma equilibrada entre robustez técnica (herança desde 1990) e simplicidade de uma plataforma web moderna, focando no comércio local e varejo físico que busca digitalização.
        </p>
        <ul className="list-disc list-inside space-y-2">
          <li><strong>Website:</strong> Estrutura clara focada em conversão, mas com oportunidade de SEO de conteúdo</li>
          <li><strong>YouTube:</strong> Predominância de tutoriais técnicos com baixo engajamento</li>
          <li><strong>Instagram:</strong> Potencial para conteúdo visual de consumo rápido</li>
          <li><strong>Google Meu Negócio:</strong> Presença local estabelecida, mas com poucas avaliações</li>
        </ul>
      </SectionCard>

      {/* Branding e Posicionamento */}
      <SectionCard
        id="branding"
        title="Branding e Posicionamento"
        subtitle="Construindo uma marca que transmita confiança, inovação e simplicidade"
        image="https://private-us-east-1.manuscdn.com/sessionFile/3WCyuL15NvjhoWVOYPAhRX/sandbox/PzV1kfhFPTnR7247CN5OOF-img-2_1770037226000_na1fn_YnJhbmRpbmctc3RyYXRlZ3k.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvM1dDeXVMMTVOdmpob1dWT1lQQWhSWC9zYW5kYm94L1B6VjFrZmhGUFRuUjcyNDdDTjVPT0YtaW1nLTJfMTc3MDAzNzIyNjAwMF9uYTFmbl9ZbkpoYm1ScGJtY3RjM1J5WVhSbFozay5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=D9pDF2rYvnLHXj8DGkNxsJJMMpzZw07PeWE~G6zRII3jJ63xik8Ke04us5OzD7UlriZustKJNgfBEEVT83BqfV0oqUF57nIeSdpzULxJKehPyrjVwMui5Mpe1oew64dr05gQD29Xuq7L-0d6d17OwT82AAnDDo2OE2iTFCP7UF5fUzRU3ABhRNxoyjYUiTnz0J1eVvMuyGSkMXsS0zMVPt4MdrCiEb-Z9loYFr-D0Zt-vQRXvIDO9EqAK~~Q3lWL8LCcyhNHJy3hRUsfNlghZl7eEPAmxocsU8YoUgcXijstsuMTAmYO~4Svm90pWf5gQNgq1esvAl3FnoMQ9Mdm6g__"
        imageAlt="Branding Guidelines"
        imagePosition="left"
      >
        <p>
          O VendaSimples deve capitalizar sua história e expertise para construir uma marca que transmita confiança, inovação e simplicidade. A mensagem central deve reforçar que é possível ter uma gestão empresarial eficiente e moderna, sem abrir mão da segurança de um sistema consolidado.
        </p>
        <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 my-4">
          <p className="font-semibold text-primary">Mensagem Central:</p>
          <p className="text-sm mt-2">
            "O VendaSimples é a solução ideal para empreendedores que buscam simplificar a gestão sem abrir mão da segurança e da capacidade de um sistema consolidado."
          </p>
        </div>
        <ul className="list-disc list-inside space-y-2">
          <li><strong>Tom de Voz:</strong> Profissional, acessível e empático</li>
          <li><strong>Identidade Visual:</strong> Paleta azul transmitindo confiança e tecnologia</li>
          <li><strong>Narrativa:</strong> Cases de sucesso demonstrando transformação de negócios</li>
        </ul>
      </SectionCard>

      {/* SEO Técnico */}
      <SectionCard
        id="seo"
        title="SEO Técnico e Otimização"
        subtitle="Dominando os crawlers do Google e melhorando a visibilidade orgânica"
        image="https://private-us-east-1.manuscdn.com/sessionFile/3WCyuL15NvjhoWVOYPAhRX/sandbox/PzV1kfhFPTnR7247CN5OOF-img-3_1770037230000_na1fn_c2VvLW9wdGltaXphdGlvbg.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvM1dDeXVMMTVOdmpob1dWT1lQQWhSWC9zYW5kYm94L1B6VjFrZmhGUFRuUjcyNDdDTjVPT0YtaW1nLTNfMTc3MDAzNzIzMDAwMF9uYTFmbl9jMlZ2TFc5d2RHbHRhWHBoZEdsdmJnLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Q4udvb2E7XK-e71aRn3JraZ8mEh23NtoKfRTrd03caByMBP0U28OQknhrNfPpd1hY9BpJTWhRspVRpE2YzaPFHV9NcH3EnT-8D9FgZg-DN0YgANfIwMR2LJkEDsDhjmRzOzhIjZHAgWMjfxyMOVLYTSq93r0dFQZ7sB6LBmyzH3kzbQDE6gjldimJxXGSmYFUW6zK8sJqLZ6ubRq2N7nGHf1LoDMX3PLk7D7izHcsUkfK6VKKBzDkpD-iCLixkuc6nqK9w~td3206BmvLKHBLHPFhtvZfFsbG27bcAL9Pcv61rauJYi3WXmIRQm0FN8aKQx2MctAWIFeeEDEFsYsBQ__"
        imageAlt="SEO Optimization"
        imagePosition="right"
      >
        <p>
          Para melhorar a visibilidade orgânica e a indexação nos mecanismos de busca, é fundamental implementar otimizações técnicas e de conteúdo, considerando o funcionamento dos crawlers do Google.
        </p>
        <ul className="list-disc list-inside space-y-2">
          <li><strong>Auditoria Técnica:</strong> Velocidade de carregamento, responsividade mobile, estrutura de URLs</li>
          <li><strong>Palavras-Chave:</strong> "Sistema emissor de nota fiscal", "Software para MEI", "PDV para loja"</li>
          <li><strong>Topic Clusters:</strong> Organização de conteúdo em pillar pages e artigos satélites</li>
          <li><strong>Schema Markup:</strong> Dados estruturados para rich snippets</li>
          <li><strong>Link Building:</strong> Aquisição de backlinks de qualidade</li>
        </ul>
      </SectionCard>

      {/* Estratégia de Conteúdo */}
      <SectionCard
        id="conteudo"
        title="Estratégia de Conteúdo"
        subtitle="Educando, engajando e convertendo em diferentes estágios da jornada"
        image="https://private-us-east-1.manuscdn.com/sessionFile/3WCyuL15NvjhoWVOYPAhRX/sandbox/PzV1kfhFPTnR7247CN5OOF-img-4_1770037235000_na1fn_Y29udGVudC1zdHJhdGVneQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvM1dDeXVMMTVOdmpob1dWT1lQQWhSWC9zYW5kYm94L1B6VjFrZmhGUFRuUjcyNDdDTjVPT0YtaW1nLTRfMTc3MDAzNzIzNTAwMF9uYTFmbl9ZMjl1ZEdWdWRDMXpkSEpoZEdWbmVRLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=BWuOY3sqNi26N9EXA8F8FiONol-vnwJkANrYMr6NlIX81DN4ssa3dwhSwrgxVmkIMzR~Zp7brp~2cSbmYED1mNjxT0d91lICjNoT4q0cx98o2E7p6KTbdZZFaE05Zd0V41Tw4Ty60scIg2SilJTG7n2ihBxQjV2kBdqE~stG3yv-0V~-782Q7O1PbVjNyC1ipQ1SmoQrXqVmZphGmsSfxPbFp6E2xWU7J2cE6ojAEmf027aMHHwCiJjO7iGwtlLciUNX1HA7JsjjLWsKE3HcRWyYkHO8lM2UsoLgngPu7lz~lqkSW~ifjlzhwH7~RWTiAqn1vAIH4AXMkz7eLcJqfw__"
        imageAlt="Content Marketing Strategy"
        imagePosition="left"
      >
        <p>
          A estratégia de conteúdo deve ser diversificada, buscando educar, engajar e converter o público em diferentes estágios da jornada de compra, indo além dos tutoriais técnicos.
        </p>
        <div className="space-y-3">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="font-semibold text-sm text-primary">Topo de Funil (Consciência)</p>
            <p className="text-sm mt-1">Artigos sobre desafios comuns, dicas de gestão, tendências de mercado</p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="font-semibold text-sm text-primary">Meio de Funil (Consideração)</p>
            <p className="text-sm mt-1">Comparativos, guias de funcionalidades, benefícios específicos</p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="font-semibold text-sm text-primary">Fundo de Funil (Decisão)</p>
            <p className="text-sm mt-1">Cases de sucesso, demonstrações, FAQs, depoimentos</p>
          </div>
        </div>
      </SectionCard>

      {/* Redes Sociais */}
      <SectionCard
        id="redes-sociais"
        title="Estratégias de Redes Sociais"
        subtitle="Construindo comunidade e gerando autoridade de marca"
        image="https://private-us-east-1.manuscdn.com/sessionFile/3WCyuL15NvjhoWVOYPAhRX/sandbox/PzV1kfhFPTnR7247CN5OOF-img-5_1770037233000_na1fn_c29jaWFsLW1lZGlhLXN0cmF0ZWd5.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvM1dDeXVMMTVOdmpob1dWT1lQQWhSWC9zYW5kYm94L1B6VjFrZmhGUFRuUjcyNDdDTjVPT0YtaW1nLTVfMTc3MDAzNzIzMzAwMF9uYTFmbl9jMjlqYVdGc0xXMWxaR2xoTFhOMGNtRjBaV2Q1LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=csbJ7pp2yabN5TE0JXHm4inPEqvP4Se8FKtpYjbp5VPkRtcJQZFAdbFuCDbsMX78zSLHJWaKuFKkahky8PxQZEswx5ZpqmZ4uNP-ELVK~35XyCOmN-dmZpAGvwQlUFh5soBFNZQSmQ4bQ2RVp7qVbQ0PUhUVSk7z9ZrXDx~YyAyP-Pt24rhhZRQLu2-nu7U6oMbp8VeE4y78Q~rXpulM0ch9Cyu2IPhphsxMjA3iYdKtXv-cw9RFsmjLai88ypIV0w4u-D8phYsz1HZOPwu3OMOrZXlH4qMUuAk7btAnUerOVGlSC0l6uQxBtkLFv2guGoDCbc0C2R56Gky2smchjQ__"
        imageAlt="Social Media Strategy"
        imagePosition="right"
      >
        <p>
          O objetivo nas redes sociais é construir uma comunidade engajada, gerar autoridade de marca e direcionar tráfego qualificado para o site, adaptando a comunicação para cada plataforma.
        </p>
        <ul className="list-disc list-inside space-y-2">
          <li><strong>Instagram:</strong> Reels, carrosséis com dicas, Stories interativos, conteúdo visual atraente</li>
          <li><strong>YouTube:</strong> Reestruturação com playlists educativas, vídeos de topo de funil, webinars</li>
          <li><strong>Facebook:</strong> Compartilhamento de conteúdo, anúncios direcionados, participação em grupos</li>
          <li><strong>LinkedIn:</strong> Conteúdo institucional, marcos da empresa, marca empregadora</li>
        </ul>
      </SectionCard>

      {/* Tráfego Pago */}
      <SectionCard
        id="trafego-pago"
        title="Estratégia de Tráfego Pago"
        subtitle="Acelerando geração de leads e vendas com mídia paga estratégica"
        image="https://private-us-east-1.manuscdn.com/sessionFile/3WCyuL15NvjhoWVOYPAhRX/sandbox/PzV1kfhFPTnR7247CN5OOF-img-1_1770037228000_na1fn_aGVyby1tYXJrZXRpbmctc3RyYXRlZ3k.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvM1dDeXVMMTVOdmpob1dWT1lQQWhSWC9zYW5kYm94L1B6VjFrZmhGUFRuUjcyNDdDTjVPT0YtaW1nLTFfMTc3MDAzNzIyODAwMF9uYTFmbl9hR1Z5YnkxdFlYSnJaWFJwYm1jdGMzUnlZWFJsWjNrLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=kcxnWQ0neTDUPiAE~jxiApazy-Rn33XssB6kMERtunKfcM~CLtp-0et3MYumdR67~OEBfNxFwSnxec~251n1zVWSG7kTelYOjv19-acGBvrfykSi~TbiXUjuCOGFSUFqw7lvf7UUf4u9zFUz~DY5W60G3Hf7kkNaa6X5rHt4zvYcIbfMHLGFBaotifg7LysOVBbxzxspE4oHn9KEeO5qc4JBe0ALVRprMSt3ns9ta2Ob-3xVsGNOmF4I1rTIM~VjL44D2CHYXU28U3XB080BDTXIaCPhlJyGvVf~KuKKWZKboXGNaELru67P2qQ6xr3fc7MjZd28FQLB8BinvReoWA__"
        imageAlt="Paid Traffic Strategy"
        imagePosition="left"
      >
        <p>
          A estratégia de tráfego pago visa acelerar a geração de leads e vendas, alcançando um público mais amplo e segmentado, com foco em otimização de custo e retorno sobre investimento.
        </p>
        <div className="space-y-3">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="font-semibold text-sm text-primary">Google Ads</p>
            <p className="text-sm mt-1">Search (palavras-chave de fundo de funil), Display (remarketing), YouTube Ads</p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="font-semibold text-sm text-primary">Meta Ads (Facebook & Instagram)</p>
            <p className="text-sm mt-1">Geração de leads, conversão, públicos personalizados e lookalike</p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="font-semibold text-sm text-primary">KPIs Essenciais</p>
            <p className="text-sm mt-1">CAC, CPL, Taxa de Conversão, ROAS</p>
          </div>
        </div>
      </SectionCard>

      <Footer />
    </div>
  );
}

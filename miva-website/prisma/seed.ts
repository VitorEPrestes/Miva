import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("admin123", 10);

  await prisma.user.upsert({
    where: { email: "admin@miva.com.br" },
    update: {},
    create: {
      name: "Admin MIVA",
      email: "admin@miva.com.br",
      hashedPassword,
      role: "admin",
    },
  });

  await prisma.siteConfig.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      companyName: "MIVA",
      tagline: "Tecnologia que transforma negócios",
      description:
        "Desenvolvemos ERPs personalizados e sites modernos que impulsionam a transformação digital da sua empresa.",
      email: "contato@miva.com.br",
      phone: "(11) 99999-9999",
      address: "São Paulo, SP - Brasil",
    },
  });

  const admin = await prisma.user.findUnique({
    where: { email: "admin@miva.com.br" },
  });

  if (admin) {
    await prisma.blogPost.createMany({
      data: [
        {
          title: "Como um ERP personalizado pode transformar sua empresa",
          slug: "como-erp-personalizado-transforma-empresa",
          excerpt:
            "Descubra como sistemas ERP sob medida podem otimizar processos e aumentar a eficiência do seu negócio.",
          content:
            "<h2>Por que investir em um ERP personalizado?</h2><p>Muitas empresas começam usando planilhas e sistemas genéricos, mas conforme o negócio cresce, essas soluções se tornam limitantes. Um ERP personalizado se adapta aos processos únicos da sua empresa, eliminando retrabalho e automatizando tarefas repetitivas.</p><h2>Benefícios principais</h2><ul><li>Automação de processos internos</li><li>Integração total entre setores</li><li>Relatórios personalizados em tempo real</li><li>Escalabilidade para crescer junto com o negócio</li></ul><p>Na MIVA, desenvolvemos ERPs que se moldam à sua operação, não o contrário.</p>",
          published: true,
          featured: true,
          tags: '["erp", "tecnologia", "gestão"]',
          authorId: admin.id,
          publishedAt: new Date("2024-12-01"),
        },
        {
          title: "A importância de um site moderno para sua empresa",
          slug: "importancia-site-moderno-empresa",
          excerpt:
            "Seu site é a vitrine digital do seu negócio. Veja por que investir em um design moderno e responsivo é essencial.",
          content:
            "<h2>Primeiras impressões importam</h2><p>75% dos consumidores julgam a credibilidade de uma empresa pelo seu site. Um design moderno e responsivo não é luxo, é necessidade.</p><h2>O que faz um site ser eficaz?</h2><ul><li>Design responsivo que funciona em qualquer dispositivo</li><li>Velocidade de carregamento rápida</li><li>SEO otimizado para aparecer no Google</li><li>Experiência de usuário intuitiva</li></ul><p>Na MIVA, criamos sites que convertem visitantes em clientes.</p>",
          published: true,
          featured: false,
          tags: '["site", "design", "marketing digital"]',
          authorId: admin.id,
          publishedAt: new Date("2024-11-15"),
        },
        {
          title: "Tendências de tecnologia para 2025",
          slug: "tendencias-tecnologia-2025",
          excerpt:
            "As principais tendências tecnológicas que vão impactar empresas em 2025 e como se preparar para elas.",
          content:
            "<h2>O futuro é agora</h2><p>A transformação digital não é mais uma opção, é uma necessidade. Empresas que não se adaptam ficam para trás.</p><h2>Principais tendências</h2><ul><li>Inteligência Artificial aplicada a processos de negócio</li><li>Automação de fluxos de trabalho</li><li>Cloud computing como padrão</li><li>Cibersegurança como prioridade</li></ul><p>Esteja preparado para o futuro com a MIVA.</p>",
          published: true,
          featured: false,
          tags: '["tecnologia", "tendências", "inovação"]',
          authorId: admin.id,
          publishedAt: new Date("2024-10-20"),
        },
      ],
      });

    await prisma.portfolioProject.createMany({
      data: [
        {
          title: "ERP Logístico | TransPorto",
          slug: "erp-logistico-transporto",
          description:
            "Sistema ERP completo para gestão logística, incluindo rastreamento de cargas, gestão de frota e relatórios em tempo real.",
          content:
            "<h2>O desafio</h2><p>A TransPorto precisava de um sistema que integrasse todas as áreas da operação logística, desde o rastreamento de cargas até a gestão financeira.</p><h2>A solução</h2><p>Desenvolvemos um ERP personalizado com módulos de rastreamento, gestão de frota, faturamento e relatórios avançados.</p><h2>Resultados</h2><ul><li>40% de redução em custos operacionais</li><li>60% mais velocidade nos processos</li><li>100% de visibilidade da operação em tempo real</li></ul>",
          category: "erp",
          technologies: '["Next.js", "Node.js", "PostgreSQL", "Docker"]',
          imageUrl: "/images/portfolio/erp-logistico.jpg",
          clientName: "TransPorto Ltda",
          featured: true,
          published: true,
          completedAt: new Date("2024-08-15"),
        },
        {
          title: "Site Institucional | Café Artesanal",
          slug: "site-institucional-cafe-artesanal",
          description:
            "Site moderno e responsivo para cafeteria premium, com cardápio digital, reservas e integração com redes sociais.",
          content:
            "<h2>O desafio</h2><p>A Café Artesanal precisava de um site que refletisse a qualidade e sofisticação de seus produtos.</p><h2>A solução</h2><p>Criamos um site com design elegante, cardápio interativo, sistema de reservas e integração com Instagram.</p><h2>Resultados</h2><ul><li>150% mais reservas online</li><li>200% mais seguidores nas redes sociais</li><li>Taxa de rejeição reduzida em 45%</li></ul>",
          category: "website",
          technologies: '["Next.js", "Tailwind CSS", "Framer Motion"]',
          imageUrl: "/images/portfolio/site-cafe.jpg",
          clientName: "Café Artesanal",
          featured: true,
          published: true,
          completedAt: new Date("2024-06-20"),
        },
        {
          title: "ERP Financeiro | InvestPlus",
          slug: "erp-financeiro-investplus",
          description:
            "Plataforma financeira completa com gestão de investimentos, relatórios automatizados e dashboard analítico.",
          category: "erp",
          technologies: '["React", "Node.js", "MongoDB", "AWS"]',
          imageUrl: "/images/portfolio/erp-financeiro.jpg",
          clientName: "InvestPlus S.A.",
          featured: false,
          published: true,
          completedAt: new Date("2024-04-10"),
        },
      ],
    });
  }

  console.log("✅ Database seeded successfully");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { Award, CheckCircle, MessageSquare, Mic, Video } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="largeSmallSizeLargeTitles"
        background="noiseDiagonalGradient"
        cardStyle="outline"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Início",
          id: "hero",
        },
        {
          name: "Sobre",
          id: "about",
        },
        {
          name: "Programas",
          id: "features",
        },
        {
          name: "Impacto",
          id: "metrics",
        },
        {
          name: "Contacto",
          id: "contact",
        },
      ]}
      brandName="Mentorize"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-animated-grid",
      }}
      title="Mais que mentoria, transformação."
      description="Conectamos jovens a mentores e experiências que transformam potencial em liderança e oportunidades reais em Angola."
      buttons={[
        {
          text: "Saiba Mais",
          href: "#about",
        },
      ]}
      carouselItems={[
        {
          id: "1",
          imageSrc: "http://img.b2bpic.net/free-photo/business-executives-interacting-with-each-other_1170-1778.jpg?_wi=1",
          imageAlt: "Mentoria 1",
        },
        {
          id: "2",
          imageSrc: "http://img.b2bpic.net/free-photo/group-friends-planning-trip-cafe_23-2148952378.jpg?_wi=1",
          imageAlt: "Mentoria 2",
        },
        {
          id: "3",
          imageSrc: "http://img.b2bpic.net/free-photo/people-meeting-support-group_23-2151079554.jpg?_wi=1",
          imageAlt: "Mentoria 3",
        },
        {
          id: "4",
          imageSrc: "http://img.b2bpic.net/free-photo/shy-cute-brunette-girl-scared-singing-public-standing-with-microphone-looking-nervous_1258-125904.jpg?_wi=1",
          imageAlt: "Mentoria 4",
        },
        {
          id: "5",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-social-media-vlogger-wearing-studio-headset-talking-with-online-listeners-using-livestream-microphone-podcasting-home-living-room-woman-host-recording-production_482257-27634.jpg?_wi=1",
          imageAlt: "Mentoria 5",
        },
        {
          id: "6",
          imageSrc: "http://img.b2bpic.net/free-photo/people-making-banners-full-shot_23-2149343464.jpg",
          imageAlt: "Mentoria 6",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={true}
      heading={[
        {
          type: "text",
          content: "Sobre a Mentorize",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/youth-culture-young-adult-generation-teenagers_53876-13848.jpg",
          alt: "Sobre Mentorize",
        },
        {
          type: "text",
          content: "Nossa plataforma capacita jovens angolanos através de mentoria, debate e desenvolvimento pessoal para construir um futuro de liderança.",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Mentoria Jovem",
          description: "Ciclos de 12 semanas com acompanhamento quinzenal para carreiras e liderança.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/teens-doing-experiments-robotics-laboratory-boy-girl-protective-glasses-working_1268-23736.jpg",
            imageAlt: "Mentoria",
          },
          items: [
            {
              icon: Award,
              text: "Orientação de carreira",
            },
            {
              icon: CheckCircle,
              text: "Mentores especializados",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/business-executives-interacting-with-each-other_1170-1778.jpg?_wi=2",
          imageAlt: "youth technology project",
        },
        {
          title: "Conteúdo Digital",
          description: "Podcast 'Voz da Nova Geração' e vídeos educativos focados em empreendedorismo.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-young-people-church-praying_23-2150870052.jpg",
            imageAlt: "Conteúdo",
          },
          items: [
            {
              icon: Mic,
              text: "Podcast semanal",
            },
            {
              icon: Video,
              text: "Vídeos rápidos",
            },
          ],
          reverse: true,
          imageSrc: "http://img.b2bpic.net/free-photo/group-friends-planning-trip-cafe_23-2148952378.jpg?_wi=2",
          imageAlt: "youth technology project",
        },
        {
          title: "Torneios e Debate",
          description: "Competições estruturadas para fomentar o pensamento crítico e disciplina.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/side-view-young-people-recording-podcast_23-2149386536.jpg",
            imageAlt: "Debate",
          },
          items: [
            {
              icon: MessageSquare,
              text: "Clube de Debate",
            },
            {
              icon: Gamepad2,
              text: "Torneios mensais",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/people-meeting-support-group_23-2151079554.jpg?_wi=2",
          imageAlt: "youth technology project",
        },
      ]}
      title="Pilares de Transformação"
      description="Nossos programas abrangentes foram desenhados para desenvolver competências socioemocionais e técnicas."
    />
  </div>

  <div id="programs" data-section="programs">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={true}
      products={[
        {
          id: "1",
          name: "Programa de Mentoria",
          price: "Quinzenal",
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-group-young-students-sitting-studying_171337-13368.jpg",
        },
        {
          id: "2",
          name: "Clube de Debate",
          price: "Semanal",
          imageSrc: "http://img.b2bpic.net/free-photo/trans-person-working-office-with-colleagues_23-2149286979.jpg",
        },
        {
          id: "3",
          name: "Bolsa Jovem Futuro",
          price: "Suporte",
          imageSrc: "http://img.b2bpic.net/free-photo/young-team-coworkers-working-project_273609-16148.jpg",
        },
        {
          id: "4",
          name: "Podcast Voz da Nova",
          price: "Quinzenal",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-friends-recording-podcast-together_23-2149446245.jpg",
        },
        {
          id: "5",
          name: "Torneios de Lógica",
          price: "Mensal",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-artist-painting-picture-home_1303-31288.jpg",
        },
        {
          id: "6",
          name: "Espaço Seguro",
          price: "Mensal",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-using-laptop-while-having-coffee-bed_107420-96283.jpg",
        },
      ]}
      title="Nossos Programas"
      description="Explore as oportunidades disponíveis para acelerar seu desenvolvimento pessoal."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "1",
          value: "100+",
          description: "Jovens mentorados",
        },
        {
          id: "2",
          value: "13",
          description: "Escolas parceiras",
        },
        {
          id: "3",
          value: "100%",
          description: "Compromisso social",
        },
      ]}
      title="Nosso Impacto em Números"
      description="Metas estabelecidas para o primeiro ano de operações."
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Escola Secundária A",
        "Universidade B",
        "AngolaTech",
        "Fundação Liderança",
        "Hub Inovação",
        "Tech Angolana",
        "Educação Futuro",
      ]}
      title="Parceiros Institucionais"
      description="Apoiadores da transformação juvenil em Angola."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Ana Silva",
          date: "12/03/2024",
          title: "Estudante",
          quote: "A mentoria mudou a forma como vejo o meu futuro.",
          tag: "Mentorado",
          avatarSrc: "http://img.b2bpic.net/free-photo/authentic-book-club-scene_23-2150104577.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/business-executives-interacting-with-each-other_1170-1778.jpg?_wi=3",
          imageAlt: "youth mentor portrait",
        },
        {
          id: "2",
          name: "João Paulo",
          date: "15/03/2024",
          title: "Estudante",
          quote: "O Clube de Debate deu-me confiança para falar em público.",
          tag: "Mentorado",
          avatarSrc: "http://img.b2bpic.net/free-photo/community-young-women-marching-equal-rights_23-2148421955.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/group-friends-planning-trip-cafe_23-2148952378.jpg?_wi=3",
          imageAlt: "youth mentor portrait",
        },
        {
          id: "3",
          name: "Maria Sousa",
          date: "20/03/2024",
          title: "Graduanda",
          quote: "Ajudar os jovens a encontrarem o seu caminho é gratificante.",
          tag: "Mentor",
          avatarSrc: "http://img.b2bpic.net/free-photo/woman-carries-yoga-mat-rests-after-training-concentrated-into-distance-wears-sweatshirt-poses-healthy-lifestyle-wellbeing-concept_273609-56249.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/people-meeting-support-group_23-2151079554.jpg?_wi=3",
          imageAlt: "youth mentor portrait",
        },
        {
          id: "4",
          name: "Carlos Silva",
          date: "22/03/2024",
          title: "Empreendedor",
          quote: "O Espaço Seguro foi crucial para o meu desenvolvimento emocional.",
          tag: "Mentorado",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-young-confident-businessman-wearing-glasses_158595-5355.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/shy-cute-brunette-girl-scared-singing-public-standing-with-microphone-looking-nervous_1258-125904.jpg?_wi=2",
          imageAlt: "youth mentor portrait",
        },
        {
          id: "5",
          name: "Beatriz Lima",
          date: "25/03/2024",
          title: "Voluntária",
          quote: "Fazer parte desta comunidade é um privilégio.",
          tag: "Mentor",
          avatarSrc: "http://img.b2bpic.net/free-photo/life-after-covid-freedom-concept_23-2149068459.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-social-media-vlogger-wearing-studio-headset-talking-with-online-listeners-using-livestream-microphone-podcasting-home-living-room-woman-host-recording-production_482257-27634.jpg?_wi=2",
          imageAlt: "youth mentor portrait",
        },
      ]}
      title="Voz da Nova Geração"
      description="Veja o que os nossos jovens e mentores dizem sobre a Mentorize."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "1",
          title: "Quem pode participar?",
          content: "Jovens e adolescentes da 7ª à 9ª classe, ensino médio e pré-universitário.",
        },
        {
          id: "2",
          title: "Como funcionam as mentorias?",
          content: "Ciclos quinzenais presenciais ou online com duração de 12 semanas.",
        },
        {
          id: "3",
          title: "É gratuito?",
          content: "O programa é apoiado por parceiros, com eventos e planos premium opcionais.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/laptop-with-notebook-wooden-table_23-2148036925.jpg"
      mediaAnimation="slide-up"
      title="Perguntas Frequentes"
      description="Tire suas dúvidas sobre o Mentorize."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "rotated-rays-animated-grid",
      }}
      tag="Mentorize"
      title="Junte-se ao Movimento"
      description="Inscreva-se para receber atualizações e oportunidades de mentoria."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Mentorize"
      leftLink={{
        text: "Privacidade",
        href: "#",
      }}
      rightLink={{
        text: "Copyright © 2024",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}

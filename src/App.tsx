import { ArrowRight, Check, MapPin, MessageCircle, Phone, Star } from 'lucide-react';
import { FaqAccordion } from './components/FaqAccordion';
import { GalleryLightbox } from './components/GalleryLightbox';
import { Navbar } from './components/Navbar';
import { ResilientImage } from './components/ResilientImage';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { BUSINESS, GALLERY_PHOTOS, SERVICES, TESTIMONIALS } from './data/business';

export default function App() {
  return (
    <div id="inicio" className="min-h-screen bg-[#F8F8F7] text-[#1F1F1F]">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="bg-[#2B2B2B] text-white">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-[#D4AF37]">
                  <span>{BUSINESS.unit}</span>
                  <span aria-hidden="true" className="text-neutral-500">
                    ·
                  </span>
                  <span className="text-neutral-200">Jardim Camburi, Vitória - ES</span>
                </div>

                <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
                  {BUSINESS.slogan}. Cuidado completo para o seu veículo.
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-200 sm:text-lg">
                  No {BUSINESS.name}, cada veículo recebe atenção detalhada da lataria ao interior, com produtos seguros para a pintura e atendimento direto em Jardim Camburi.
                </p>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <a
                    href={BUSINESS.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#D4AF37] px-6 py-3 text-base font-semibold text-[#1C1C1C] whitespace-nowrap transition-colors duration-150 hover:bg-[#C09C29] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>Agendar no WhatsApp</span>
                  </a>

                  <a
                    href="#galeria"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:border-[#D4AF37] hover:text-[#D4AF37] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                  >
                    <span>Ver fotos do espaço</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-white/15 bg-[#1C1C1C] sm:min-h-[380px]">
                  <ResilientImage
                    src={GALLERY_PHOTOS[0].src}
                    alt={GALLERY_PHOTOS[0].alt}
                    loading="eager"
                    fallbackTitle={BUSINESS.name}
                    className="h-full w-full object-cover lg:h-full"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="text-xs font-medium text-[#D4AF37]">Atendimento presencial</p>
                    <p className="mt-1 text-sm font-medium text-white sm:text-base">
                      {BUSINESS.address}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-width business info strip below hero split */}
            <div className="mt-12 grid grid-cols-1 divide-y divide-white/15 rounded-xl border border-white/15 bg-[#4A4A4A]/45 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              <div className="p-5">
                <p className="text-xs font-medium text-[#D4AF37]">Endereço</p>
                <p className="mt-1.5 text-sm font-medium text-white">{BUSINESS.street}</p>
                <p className="mt-0.5 text-xs text-neutral-300">Jardim Camburi, Vitória - ES</p>
              </div>
              <div className="p-5">
                <p className="text-xs font-medium text-[#D4AF37]">Telefone e WhatsApp</p>
                <a
                  href={BUSINESS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-block text-sm font-semibold text-white tabular-nums transition-colors hover:text-[#D4AF37]"
                >
                  {BUSINESS.phoneDisplay}
                </a>
                <p className="mt-0.5 text-xs text-neutral-300">Resposta rápida para agendamentos</p>
              </div>
              <div className="p-5">
                <p className="text-xs font-medium text-[#D4AF37]">Padrão de cuidado</p>
                <p className="mt-1.5 text-sm font-medium text-white">Produtos de pH neutro</p>
                <p className="mt-0.5 text-xs text-neutral-300">Microfibra e acabamento dedicado</p>
              </div>
              <div className="p-5">
                <p className="text-xs font-medium text-[#D4AF37]">Pagamento</p>
                <p className="mt-1.5 text-sm font-medium text-white">Pix, cartão e dinheiro</p>
                <p className="mt-0.5 text-xs text-neutral-300">Praticidade na retirada do veículo</p>
              </div>
            </div>
          </div>
        </section>

        {/* Serviços Section - Asymmetric Bento Grid */}
        <section id="servicos" className="bg-[#F8F8F7] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 border-b border-[#4A4A4A]/15 pb-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#9A7B1C]">Serviços automotivos</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#1F1F1F] sm:text-4xl [text-wrap:balance]">
                  Limpeza pensada para preservar cada detalhe do seu carro
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#4A4A4A]">
                Do uso diário na cidade aos cuidados pós-viagem, alinhamos agilidade e capricho para entregar seu veículo sempre limpo.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
              {SERVICES.map((service, index) => {
                const isPrimary = index === 0;
                const isLast = index === 3;
                return (
                  <article
                    key={service.number}
                    className={`flex flex-col justify-between rounded-xl p-6 sm:p-8 ${
                      isPrimary
                        ? 'bg-[#4A4A4A] text-white lg:col-span-7'
                        : isLast
                        ? 'border border-[#4A4A4A]/15 bg-[#FFFFFF] text-[#1F1F1F] lg:col-span-7'
                        : 'border border-[#4A4A4A]/15 bg-[#FFFFFF] text-[#1F1F1F] lg:col-span-5'
                    }`}
                  >
                    <div>
                      <p
                        className={`font-display text-sm font-semibold tabular-nums ${
                          isPrimary ? 'text-[#D4AF37]' : 'text-[#9A7B1C]'
                        }`}
                      >
                        {service.number}
                      </p>
                      <h3
                        className={`mt-2 font-display text-2xl font-bold tracking-tight ${
                          isPrimary ? 'text-white' : 'text-[#1F1F1F]'
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p
                        className={`mt-3 text-sm leading-relaxed sm:text-base ${
                          isPrimary ? 'text-neutral-100' : 'text-[#4A4A4A]'
                        }`}
                      >
                        {service.description}
                      </p>
                    </div>

                    <ul
                      className={`mt-6 space-y-2.5 border-t pt-5 text-sm ${
                        isPrimary
                          ? 'border-white/15 text-neutral-100'
                          : 'border-[#4A4A4A]/10 text-[#2B2B2B]'
                      }`}
                    >
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isPrimary ? 'text-[#D4AF37]' : 'text-[#9A7B1C]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Galeria com Lightbox */}
        <GalleryLightbox />

        {/* Depoimentos Section */}
        <section id="depoimentos" className="bg-[#F3F2EF] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 border-b border-[#4A4A4A]/15 pb-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#9A7B1C]">Opinião de quem já lavou conosco</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#1F1F1F] sm:text-4xl [text-wrap:balance]">
                  Avaliações de clientes em Jardim Camburi
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#4A4A4A]">
                Confiança construída na rotina de motoristas que buscam pontualidade, respeito ao veículo e acabamento limpo.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((testimonial) => (
                <article
                  key={testimonial.id}
                  className="flex flex-col justify-between rounded-xl border border-[#4A4A4A]/15 bg-[#FFFFFF] p-6 sm:p-7"
                >
                  <div>
                    <div
                      className="flex items-center gap-1 text-[#D4AF37]"
                      aria-label={`Avaliação: ${testimonial.rating} de 5 estrelas`}
                    >
                      {Array.from({ length: testimonial.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#2B2B2B] sm:text-base">
                      “{testimonial.text}”
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#4A4A4A]/10 pt-4">
                    <p className="font-display text-base font-semibold text-[#1F1F1F]">
                      {testimonial.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#4A4A4A]">
                      {testimonial.neighborhood} · {testimonial.vehicle}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <FaqAccordion />

        {/* Localização e Contato Section */}
        <section id="localizacao" className="bg-[#4A4A4A] py-20 text-white sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 rounded-2xl bg-[#2B2B2B] p-6 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-12">
              <div className="lg:col-span-7">
                <p className="text-sm font-medium text-[#D4AF37]">Localização e agendamento</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                  Traga seu carro para a Unidade 2 em Jardim Camburi
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-200">
                  Agende seu horário ou tire dúvidas diretamente pelo WhatsApp. Atendimento prático para deixar seu carro impecável sempre.
                </p>

                <dl className="mt-8 space-y-5 border-t border-white/15 pt-6">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-medium text-[#D4AF37]">Endereço completo</dt>
                      <dd className="mt-1 text-sm font-medium text-white sm:text-base">
                        {BUSINESS.address}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-medium text-[#D4AF37]">Telefone / WhatsApp</dt>
                      <dd className="mt-1 flex flex-wrap items-center gap-3 text-sm font-medium text-white sm:text-base">
                        <a
                          href={BUSINESS.phoneHref}
                          className="tabular-nums underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#D4AF37] hover:decoration-[#D4AF37]"
                        >
                          {BUSINESS.phoneDisplay}
                        </a>
                        <span aria-hidden="true" className="text-neutral-500">
                          ·
                        </span>
                        <a
                          href={BUSINESS.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#D4AF37] underline decoration-[#D4AF37]/40 underline-offset-4 transition-colors hover:text-white"
                        >
                          Enviar mensagem agora
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="flex flex-col gap-4 rounded-xl border border-white/15 bg-[#1C1C1C] p-6 sm:p-8 lg:col-span-5">
                <h3 className="font-display text-xl font-bold text-white">
                  Atendimento direto no WhatsApp
                </h3>
                <p className="text-sm leading-relaxed text-neutral-300">
                  Clique abaixo para iniciar a conversa com mensagem automática e verificar o melhor horário para lavar seu veículo hoje.
                </p>

                <a
                  href={BUSINESS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#D4AF37] px-5 py-3 text-base font-semibold text-[#1C1C1C] transition-colors duration-150 hover:bg-[#C09C29] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Agendar pelo WhatsApp</span>
                </a>

                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#D4AF37] hover:text-[#D4AF37] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Ver rota no Google Maps</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-white/10 bg-[#1C1C1C] py-12 text-neutral-300">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
            <div>
              <p className="font-display text-lg font-bold text-white">{BUSINESS.name}</p>
              <p className="mt-1 text-sm text-[#D4AF37]">{BUSINESS.slogan}</p>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-neutral-400">
                {BUSINESS.address}
              </p>
              <p className="mt-1 text-xs text-neutral-400 tabular-nums">
                WhatsApp: {BUSINESS.phoneDisplay}
              </p>
            </div>

            <nav aria-label="Links do rodapé" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <a href="#servicos" className="transition-colors hover:text-white">
                Serviços
              </a>
              <a href="#galeria" className="transition-colors hover:text-white">
                Galeria
              </a>
              <a href="#depoimentos" className="transition-colors hover:text-white">
                Depoimentos
              </a>
              <a href="#duvidas" className="transition-colors hover:text-white">
                Dúvidas
              </a>
              <a href="#localizacao" className="transition-colors hover:text-white">
                Localização
              </a>
            </nav>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-xs text-neutral-400">
            <p>© {new Date().getFullYear()} {BUSINESS.name}. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      <WhatsAppFloatingButton />
    </div>
  );
}

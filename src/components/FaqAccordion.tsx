import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { BUSINESS, FAQ_ITEMS } from '../data/business';

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? '' : id));
  };

  return (
    <section id="duvidas" className="bg-[#FFFFFF] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#9A7B1C]">Perguntas frequentes</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#1F1F1F] sm:text-4xl [text-wrap:balance]">
              Dúvidas comuns antes de trazer seu carro
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A4A4A]">
              Confira os detalhes sobre atendimento, tempo de serviço, produtos e formas de pagamento. Se precisar de outra informação, fale diretamente pelo WhatsApp.
            </p>
            <div className="mt-8">
              <a
                href={BUSINESS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#4A4A4A]/25 bg-[#F8F8F7] px-5 py-2.5 text-sm font-semibold text-[#1F1F1F] whitespace-nowrap transition-colors duration-150 hover:border-[#D4AF37] hover:bg-[#D4AF37]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                Tirar dúvida no WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[#4A4A4A]/15 border-y border-[#4A4A4A]/15">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={isOpen}
                        aria-controls={`${item.id}-content`}
                        id={`${item.id}-trigger`}
                        className="flex min-h-[56px] w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#1F1F1F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                      >
                        <span className="font-display text-lg font-semibold text-[#1F1F1F]">
                          {item.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors duration-150 ${
                            isOpen
                              ? 'border-[#D4AF37] bg-[#D4AF37] text-[#1C1C1C]'
                              : 'border-[#4A4A4A]/20 bg-[#F8F8F7] text-[#4A4A4A]'
                          }`}
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </span>
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={`${item.id}-content`}
                        role="region"
                        aria-labelledby={`${item.id}-trigger`}
                        className="pb-6 pr-12 text-sm leading-relaxed text-[#4A4A4A] sm:text-base"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

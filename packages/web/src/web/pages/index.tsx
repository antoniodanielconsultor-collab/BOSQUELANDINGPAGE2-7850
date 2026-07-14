import { useEffect, useRef, useState } from "react";
import {
  MessageCircle,
  Home,
  Sprout,
  Landmark,
  MapPinned,
  GraduationCap,
  TrendingUp,
  Plus,
} from "lucide-react";

const WHATS_NUMBER = "5584999614293";
const msg = (t: string) => `https://wa.me/${WHATS_NUMBER}?text=${encodeURIComponent(t)}`;
const CTA_MAIN = msg(
  "Olá! Vim pela página do Bosque Universitário e quero fazer uma simulação gratuita de financiamento."
);
const CTA_SEG = msg(
  "Olá! Sou das forças de segurança (polícia, bombeiros ou guarda municipal) e quero saber sobre o bônus na compra do Bosque Universitário."
);

function WhatsAppIcon({ className }: { className?: string }) {
  return <MessageCircle className={className} strokeWidth={2} />;
}

function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      {children}
    </div>
  );
}

function Eyebrow({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p
      className={`font-mono text-[11px] tracking-[0.14em] uppercase flex items-center gap-2 ${
        dark ? "text-[#E3B33C]" : "text-[#A97A1E]"
      }`}
    >
      <span className={`inline-block w-3.5 h-px ${dark ? "bg-[#E3B33C]" : "bg-[#A97A1E]"}`} />
      {children}
    </p>
  );
}

function GoldButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`w-full inline-flex items-center justify-center gap-2.5 rounded-sm px-6 py-[18px] font-semibold text-[16px] bg-[#E3B33C] text-[#16140F] border border-[#E3B33C] hover:bg-[#D3A32E] active:scale-[0.98] transition ${className}`}
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      {children}
    </a>
  );
}

function DarkButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-full inline-flex items-center justify-center gap-2.5 rounded-sm px-6 py-[18px] mt-2 font-semibold text-[16px] bg-[#16140F] text-white border border-[#16140F] hover:bg-black active:scale-[0.98] transition"
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      {children}
    </a>
  );
}

const BENEFITS = [
  { icon: Home, text: "Parcelas dentro do Minha Casa Minha Vida, feitas pra caber no seu orçamento" },
  { icon: Sprout, text: "Seu FGTS pode entrar como parte da entrada" },
  { icon: Landmark, text: "Bairro planejado, com praça e quadra já pensadas pra família" },
  { icon: MapPinned, text: "Região alta, a poucos minutos do Centro de Mossoró" },
  { icon: GraduationCap, text: "Perto das universidades — bom pra estudar ou alugar pra estudante" },
  { icon: TrendingUp, text: "Localização com valorização forte na região" },
];

const STEPS = [
  {
    n: "01",
    title: "Você fala com a gente no WhatsApp",
    text: "Conta sua situação: onde trabalha, se já tem FGTS, quanto paga de aluguel hoje.",
  },
  {
    n: "02",
    title: "A gente simula seu financiamento",
    text: "Analisamos as condições do Minha Casa Minha Vida pro seu caso e mostramos o valor da parcela.",
  },
  {
    n: "03",
    title: "Você agenda a visita",
    text: "Se fizer sentido pra você, marcamos um horário pra conhecer o bairro de pertinho.",
  },
];

const GALLERY = [
  { img: "/assets/praca.jpg", tag: "Praça", text: "Espaço central pra crianças brincarem e vizinhos se encontrarem" },
  { img: "/assets/quadra.jpg", tag: "Quadra", text: "Espaço esportivo pronto pra fim de semana em família" },
  { img: "/assets/ubs.jpg", tag: "Saúde", text: "UBS nova, dentro do próprio acesso do bairro" },
  { img: "/assets/casa1.png", tag: "Casas", text: "Casas já entregues, no padrão real do bairro" },
  { img: "/assets/casa2.png", tag: "Casas", text: "Área de garagem e varanda das unidades entregues" },
  { img: "/assets/casa3.png", tag: "Casas", text: "Acabamento e fachada das casas já concluídas" },
];

const PROXIMITY = [
  { place: "Universidades", dist: "poucos minutos" },
  { place: "Centro de Mossoró", dist: "acesso rápido" },
  { place: "UBS / hospitais", dist: "região atendida" },
  { place: "Supermercados", dist: "nas proximidades" },
];

const FAQ = [
  {
    q: "Posso usar meu FGTS?",
    a: "Sim, na maioria dos casos o FGTS pode ser usado como parte da entrada ou para amortizar o financiamento. A gente confirma sua situação específica na simulação.",
  },
  {
    q: "Preciso de uma entrada alta?",
    a: "Não necessariamente. Dentro do Minha Casa Minha Vida existem condições facilitadas, e o FGTS costuma ajudar bastante nessa parte.",
  },
  {
    q: "Quem pode financiar pelo Minha Casa Minha Vida?",
    a: "Depende da faixa de renda familiar e de não ter outro imóvel financiado no seu nome. A simulação no WhatsApp já te diz se você se encaixa.",
  },
  {
    q: "Quanto tempo demora até sair do papel?",
    a: "Depois da simulação e da análise de crédito, o processo segue os prazos do banco. A gente te acompanha em cada etapa pra não travar em burocracia.",
  },
];

function Index() {
  const [rent, setRent] = useState("");
  const [showSticky, setShowSticky] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setShowSticky(!entry.isIntersecting),
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const v = parseFloat(rent);
  const twoYears = v > 0 ? v * 24 : 0;
  const fmt = (n: number) =>
    n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

  return (
    <div className="bg-[#FBFAF8] text-[#16140F] font-['Inter',sans-serif] antialiased [&_h1]:font-['Fraunces',serif] [&_h2]:font-['Fraunces',serif] [&_h3]:font-['Fraunces',serif]">
      {/* ================= HERO ================= */}
      <header
        ref={heroRef}
        className="pt-14 pb-10 px-6"
        style={{
          background:
            "radial-gradient(circle at 85% -10%, rgba(227,179,60,0.16), transparent 55%), #FBFAF8",
        }}
      >
        <div className="max-w-[640px] mx-auto">
          <div className="flex items-center gap-2.5 mb-5">
            <img
              src="/assets/logo.png"
              alt="Bosque Universitário"
              className="w-10 h-10 rounded-lg object-cover ring-1 ring-[#A97A1E]/25 shadow-sm"
            />
            <span className="font-semibold text-[14.5px] tracking-[-0.01em]">Bosque Universitário</span>
          </div>
          <div className="mb-5">
            <Eyebrow>Residencial Planejado · Mossoró, RN</Eyebrow>
          </div>
          <h1 className="text-[30px] sm:text-[40px] leading-[1.12] font-semibold mb-4">
            Você paga aluguel todo mês.
            <br />
            Podia estar pagando{" "}
            <span
              className="not-italic"
              style={{
                background: "linear-gradient(to top, rgba(227,179,60,0.35) 35%, transparent 35%)",
                color: "#A97A1E",
                padding: "0 2px",
              }}
            >
              a sua casa
            </span>
            .
          </h1>
          <p className="text-[17px] text-[#58544C] max-w-[46ch] mb-7">
            Simulação de financiamento gratuita, direto no WhatsApp. Sem burocracia enrolada, sem letra
            miúda.
          </p>

          <div className="relative rounded-lg overflow-hidden mb-6 shadow-[0_20px_50px_-25px_rgba(22,20,15,0.35)]">
            <img
              src="/assets/gate.jpg"
              alt="Portaria do Bosque Universitário, em Mossoró"
              className="w-full aspect-[16/10] object-cover"
            />
            <span className="absolute left-3.5 bottom-3.5 bg-black/70 text-white font-mono text-[11px] tracking-[0.04em] px-2.5 py-1.5 rounded-full backdrop-blur-sm">
              Entrada do Bosque Universitário
            </span>
          </div>

          <div className="relative bg-white border border-black/10 rounded-md px-[22px] pt-[26px] pb-[22px] shadow-[0_20px_50px_-25px_rgba(22,20,15,0.35)] mb-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#8A867C] mb-2.5">
              Calculadora rápida
            </p>
            <div className="flex items-center gap-2.5 border border-black/10 rounded-sm pl-4 pr-1 py-1 bg-[#F1ECE3]">
              <span className="font-['Fraunces',serif] text-[17px] text-[#58544C]">R$</span>
              <input
                type="number"
                inputMode="decimal"
                placeholder="Quanto você paga de aluguel?"
                value={rent}
                onChange={(e) => setRent(e.target.value)}
                className="flex-1 min-w-0 border-none bg-transparent font-['Fraunces',serif] text-[22px] font-semibold py-3 outline-none placeholder:text-[#8A867C] placeholder:font-normal"
              />
            </div>
            <p className="mt-4 pt-4 border-t border-dashed border-black/10 text-[14.5px] text-[#58544C] min-h-[22px]">
              {twoYears > 0 ? (
                <>
                  Em 2 anos isso é{" "}
                  <strong className="font-mono font-medium text-[#16140F]">{fmt(twoYears)}</strong> pagos —
                  e nenhum metro quadrado seu no fim.
                </>
              ) : (
                "Digite o valor do seu aluguel e veja o que ele representa em 2 anos."
              )}
            </p>
          </div>

          <GoldButton href={CTA_MAIN}>Quero minha simulação grátis</GoldButton>
          <p className="text-center text-[12px] font-mono text-[#8A867C] mt-2.5">
            Resposta rápida · direto com um corretor
          </p>

          <div className="flex flex-wrap gap-2 mt-6">
            <span className="font-mono text-[11.5px] bg-white border border-black/10 px-3 py-1.5 rounded-full">
              <strong className="text-[#16140F] font-semibold">Minha Casa Minha Vida</strong>
            </span>
            <span className="font-mono text-[11.5px] text-[#58544C] bg-white border border-black/10 px-3 py-1.5 rounded-full">
              Entrada facilitada
            </span>
            <span className="font-mono text-[11.5px] text-[#58544C] bg-white border border-black/10 px-3 py-1.5 rounded-full">
              Uso do FGTS liberado
            </span>
          </div>
        </div>
      </header>

      {/* ================= BENEFÍCIOS ================= */}
      <section className="bg-white border-y border-black/10 py-[52px] px-6">
        <div className="max-w-[640px] mx-auto">
          <Reveal>
            <Eyebrow>Por que aqui</Eyebrow>
            <h2 className="text-[24px] sm:text-[30px] leading-[1.2] font-semibold mt-2.5 mb-7">
              O que muda quando você sai do aluguel
            </h2>
          </Reveal>

          <div className="flex flex-col">
            {BENEFITS.map((b, i) => (
              <Reveal key={i}>
                <div className="flex items-center gap-3.5 py-4 border-b border-black/10 last:border-none">
                  <span className="shrink-0 w-[34px] h-[34px] flex items-center justify-center bg-[#F1ECE3] rounded-full">
                    <b.icon className="w-[17px] h-[17px] text-[#A97A1E]" strokeWidth={2} />
                  </span>
                  <p className="text-[15px] font-medium">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-5 border border-black/10 rounded-lg overflow-hidden bg-[#F1ECE3]">
              <img
                src="/assets/seguranca.jpg"
                alt="Programa Bosque Universitário Mais Seguro — bônus de R$5.000 para forças de segurança"
                className="w-full block"
              />
              <div className="px-[18px] pt-[18px] pb-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A97A1E] block mb-1.5">
                  Benefício especial
                </span>
                <p className="text-[14.5px] text-[#58544C] mb-3.5">
                  Polícia, Bombeiros e Guarda Municipal têm um bônus à parte na compra. Se esse é o seu caso,
                  é só avisar na conversa.
                </p>
                <GoldButton href={CTA_SEG} className="py-3.5 px-5 text-[14.5px]">
                  Sou das forças de segurança
                </GoldButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= COMO FUNCIONA ================= */}
      <section className="py-[52px] px-6">
        <div className="max-w-[640px] mx-auto">
          <Reveal>
            <Eyebrow>Do zero à chave</Eyebrow>
            <h2 className="text-[24px] sm:text-[30px] leading-[1.2] font-semibold mt-2.5 mb-7">
              Como funciona a partir de agora
            </h2>
          </Reveal>

          <div className="flex flex-col">
            {STEPS.map((s) => (
              <Reveal key={s.n}>
                <div className="flex gap-4 py-5">
                  <span className="font-mono text-[13px] text-[#A97A1E] shrink-0 w-7">{s.n}</span>
                  <div>
                    <h3 className="text-[16.5px] font-semibold mb-1">{s.title}</h3>
                    <p className="text-[14.5px] text-[#58544C]">{s.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <DarkButton href={CTA_MAIN}>Começar pelo WhatsApp</DarkButton>
        </div>
      </section>

      {/* ================= GALERIA ================= */}
      <section className="bg-[#16140F] text-white py-[52px]">
        <div className="max-w-[640px] mx-auto px-6">
          <Reveal>
            <Eyebrow dark>O bairro</Eyebrow>
            <h2 className="text-[24px] sm:text-[30px] leading-[1.2] font-semibold text-white mt-2.5 mb-2.5">
              Feito pra família viver, não só pra morar
            </h2>
            <p className="text-white/60 text-[15.5px] max-w-[44ch] mb-7">
              Arraste pra conhecer os espaços do Bosque Universitário.
            </p>
          </Reveal>
        </div>
        <div className="flex gap-3 overflow-x-auto px-6 pb-1.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {GALLERY.map((g, i) => (
            <div
              key={i}
              className="shrink-0 basis-[78%] sm:basis-[46%] bg-white/[0.04] border border-white/10 rounded-md overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden bg-white/[0.04]">
                <img src={g.img} alt={g.tag} className="w-full h-full object-cover" />
              </div>
              <div className="px-4 pt-3.5 pb-[18px]">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#E3B33C] block mb-1">
                  {g.tag}
                </span>
                <p className="text-[14px] text-white/75">{g.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= LOCALIZAÇÃO ================= */}
      <section className="py-[52px] px-6">
        <div className="max-w-[640px] mx-auto">
          <Reveal>
            <Eyebrow>Onde fica</Eyebrow>
            <h2 className="text-[24px] sm:text-[30px] leading-[1.2] font-semibold mt-2.5 mb-7">
              Perto de tudo que você já usa
            </h2>
          </Reveal>

          <Reveal>
            <div className="rounded-md overflow-hidden border border-black/10 mb-5 shadow-[0_20px_50px_-25px_rgba(22,20,15,0.35)]">
              <img
                src="/assets/siteplan.jpg"
                alt="Planta do bairro Bosque Universitário com praça e UBS marcadas"
                className="w-full block"
              />
            </div>
            <p className="text-[12.5px] text-[#8A867C] font-mono -mt-2.5 mb-5">
              Planta do bairro — praça e UBS já com local definido
            </p>
          </Reveal>

          <div className="flex flex-col">
            {PROXIMITY.map((p) => (
              <Reveal key={p.place}>
                <div className="flex justify-between items-center py-3.5 border-b border-black/10 last:border-none text-[14.5px]">
                  <span className="font-medium">{p.place}</span>
                  <span className="font-mono text-[12.5px] text-[#8A867C]">{p.dist}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-white border-y border-black/10 py-[52px] px-6">
        <div className="max-w-[640px] mx-auto">
          <Reveal>
            <Eyebrow>Dúvidas diretas</Eyebrow>
            <h2 className="text-[24px] sm:text-[30px] leading-[1.2] font-semibold mt-2.5 mb-7">
              O que você precisa saber antes de chamar
            </h2>
          </Reveal>

          <div className="border-t border-black/10">
            {FAQ.map((f, i) => (
              <div key={i} className="border-b border-black/10">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex justify-between items-center gap-3 py-[18px] font-semibold text-[15px] text-left"
                >
                  {f.q}
                  <Plus
                    className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                      openFaq === i ? "rotate-45" : ""
                    }`}
                    strokeWidth={2}
                  />
                </button>
                <div
                  className={`grid transition-all duration-200 ease-out ${
                    openFaq === i ? "grid-rows-[1fr] pb-[18px]" : "grid-rows-[0fr]"
                  }`}
                  style={{ display: "grid" }}
                >
                  <div className="overflow-hidden">
                    <p className="text-[14.5px] text-[#58544C] max-w-[52ch]">{f.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA FINAL ================= */}
      <section className="bg-[#F1ECE3] py-[52px] px-6">
        <div className="max-w-[640px] mx-auto">
          <Reveal>
            <h2 className="text-[26px] sm:text-[32px] font-semibold mb-3">
              Sair do aluguel começa com uma conversa.
            </h2>
            <p className="text-[#58544C] text-[16px] max-w-[40ch] mb-6">
              Fale agora com nosso time. Sem compromisso, sem letra miúda.
            </p>
            <GoldButton href={CTA_MAIN}>Fazer minha simulação grátis</GoldButton>
          </Reveal>
        </div>
      </section>

      <footer className="pt-7 px-6 pb-[100px] text-center text-[12px] text-[#8A867C] font-mono">
        <img
          src="/assets/logo.png"
          alt="Bosque Universitário"
          className="w-7 h-7 rounded-md object-cover ring-1 ring-[#A97A1E]/25 mx-auto mb-2.5"
        />
        Bosque Universitário · Mossoró, RN
      </footer>

      {/* ================= STICKY WHATSAPP ================= */}
      <div
        className={`fixed left-4 right-4 bottom-4 z-40 transition-all duration-300 ${
          showSticky ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <a
          href={CTA_MAIN}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2.5 rounded-sm px-6 py-[18px] font-semibold text-[16px] bg-[#E3B33C] text-[#16140F] shadow-[0_14px_30px_-12px_rgba(0,0,0,0.4)] max-w-[640px] mx-auto"
        >
          <WhatsAppIcon className="w-5 h-5 shrink-0" />
          Simular no WhatsApp
        </a>
      </div>
    </div>
  );
}

export default Index;

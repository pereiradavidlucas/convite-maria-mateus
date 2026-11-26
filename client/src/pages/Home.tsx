import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, CalendarDays, Clock3, Heart, MapPin, MessageCircle, MoveUpRight } from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { COUPLE_PHOTOS, WHATSAPP_NUMBER } from "../config";

const WEDDING_DATE = new Date("2027-01-09T16:00:00-03:00").getTime();
const PLACE = "Clube do Ferro Velho";
const MAP_URL = "https://www.google.com/maps/search/?api=1&query=-15.75689754735983, -43.00715917422487";
type Countdown = { days: number; hours: number; minutes: number; seconds: number };

function getCountdown(): Countdown {
  const left = Math.max(0, WEDDING_DATE - Date.now());
  return {
    days: Math.floor(left / 86_400_000),
    hours: Math.floor((left / 3_600_000) % 24),
    minutes: Math.floor((left / 60_000) % 60),
    seconds: Math.floor((left / 1_000) % 60),
  };
}

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return <motion.div className={className} initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: reduceMotion ? 0 : 0.68, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

function formatDigits(value: number) { return String(value).padStart(2, "0"); }

export default function Home() {
  const [countdown, setCountdown] = useState(getCountdown);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [loadedPhotos, setLoadedPhotos] = useState<string[]>([]);
  const [rsvpMessage, setRsvpMessage] = useState("");
  const reduceMotion = useReducedMotion();
  const photos = useMemo(() => COUPLE_PHOTOS.filter((photo) => loadedPhotos.includes(photo)), [loadedPhotos]);
  const activePhoto = photos.length ? photos[photoIndex % photos.length] : undefined;

  useEffect(() => {
    const timer = window.setInterval(() => setCountdown(getCountdown()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    COUPLE_PHOTOS.forEach((photo) => {
      const preload = new window.Image();
      preload.onload = () => setLoadedPhotos((list) => list.includes(photo) ? list : [...list, photo]);
      preload.src = photo;
    });
  }, []);
  useEffect(() => {
    if (photos.length < 2 || reduceMotion) return;
    const timer = window.setInterval(() => setPhotoIndex((index) => (index + 1) % photos.length), 8500);
    return () => window.clearInterval(timer);
  }, [photos.length, reduceMotion]);

  function submitRsvp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const phone = WHATSAPP_NUMBER.replace(/\D/g, "");
    if (!phone || phone.length < 10) {
      setRsvpMessage("Para ativar a confirmação, preencha o número com código do país e DDD no arquivo client/src/config.ts.");
      return;
    }
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const guestPhone = String(data.get("guestPhone") ?? "").trim();
    const companions = Number(data.get("companions") ?? 0);
    const note = String(data.get("message") ?? "").trim();
    const lines = [
      "Olá, Maria e Mateus ! Confirmo minha presença no casamento:",
      `Nome: ${name}`,
      `Telefone: ${guestPhone}`,
      `Acompanhantes: ${companions}`,
      note ? `Mensagem: ${note}` : "",
    ].filter(Boolean);
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
    setRsvpMessage("A mensagem está pronta. Revise e toque em enviar no WhatsApp para concluir a confirmação.");
  }

  return (
    <main id="topo">
      <div className="page-photo" aria-hidden="true" style={{ backgroundImage: `linear-gradient(rgba(245,240,232,.12),rgba(245,240,232,.12)), url("${COUPLE_PHOTOS[0]}")` }} />
      <section className="hero" aria-labelledby="couple-name">
        <div className="hero-photo" aria-hidden="true">
          <AnimatePresence mode="sync">
            {activePhoto && <motion.img key={activePhoto} src={activePhoto} alt="" aria-hidden="true" onError={() => setLoadedPhotos((list) => list.filter((photo) => photo !== activePhoto))} initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduceMotion ? undefined : { opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 1.15 }} />}
          </AnimatePresence>
        </div>
        <div className="hero-overlay" aria-hidden="true" />
        <header className="topbar">
          <a className="brand" href="#topo" aria-label="Maria  e Mateus  — início"><span>M</span><i>+</i><span>M</span></a>
          <div className="topbar-caption">09 JAN 2027</div>
          <nav aria-label="Navegação principal"><a href="#familias">Nossa união</a><a href="#detalhes">A celebração</a><a href="#presenca">Presença <MoveUpRight size={13} /></a></nav>
        </header>
        <div className="hero-layout">
          <div className="hero-copy">
            <div className="issue-line"><span>01</span><i /> CASAMENTO · 2027</div>
            <p className="hero-kicker">Com a bênção de Deus e de nossas famílias</p>
            <h1 id="couple-name"><span>Maria </span><b>&amp;</b><span>Mateus<br className="desktop-only" /> </span></h1>
            <p className="hero-invite">Convidamos você para celebrar<br className="desktop-only" /> conosco esse momento tão especial.</p>
            <div className="hero-actions"><a className="action-solid" href="#detalhes">Ver detalhes <ArrowDown size={15} /></a><a className="action-text" href="#presenca">Confirmar presença <MoveUpRight size={14} /></a></div>
          </div>
          <aside className="date-plaque" aria-label="Data e local do casamento">
            <div className="plaque-heading"><span>GUARDE ESTA DATA</span><span>09 / 01 / 27</span></div>
            <div className="plaque-date"><strong>09</strong><div><span>JANEIRO</span><b>2027</b></div></div>
            <div className="plaque-rule" />
            <div className="plaque-info"><Clock3 size={17} /><span><small>HORÁRIO</small><b>16 horas</b></span></div>
            <div className="plaque-info"><MapPin size={17} /><span><small>LOCAL</small><a className="plaque-place-link" href={MAP_URL} target="_blank" rel="noreferrer">{PLACE}</a></span></div>
            <a className="plaque-map" href={MAP_URL} target="_blank" rel="noreferrer">Abrir localização <MoveUpRight size={14} /></a>
            <div className="plaque-countdown">
              <p>CONTAGEM REGRESSIVA</p>
              <div className="countdown-row">
                {([["days", "DIAS"], ["hours", "HRS"], ["minutes", "MIN"], ["seconds", "SEG"]] as const).map(([key, label]) => <div key={key}><strong>{formatDigits(countdown[key])}</strong><span>{label}</span></div>)}
              </div>
            </div>
          </aside>
        </div>
        <div className="hero-bottom"><span className="photo-note">UMA NOVA HISTÓRIA COMEÇA</span>{photos.length > 1 && <div className="photo-dots" aria-label="Selecionar foto">{photos.map((photo, index) => <button key={photo} className={index === photoIndex % photos.length ? "selected" : ""} type="button" onClick={() => setPhotoIndex(index)} aria-label={`Mostrar foto ${index + 1}`} />)}</div>}<a href="#familias" className="hero-scroll">ROLE PARA BAIXO <ArrowDown size={13} /></a></div>
      </section>

      <section className="story-section" id="familias">
        <div className="story-side">
          <Reveal>
            <p className="section-no">01 <span>— NOSSA UNIÃO</span></p>
            <h2>Duas histórias.<br /><em>Um só caminho.</em></h2>
            <div className="story-monogram">M<span>+</span>M</div>
          </Reveal>
        </div>
        <div className="story-content">
          <Reveal delay={0.12}>
            <blockquote>“Assim, eles já não são dois, mas sim uma só carne.”<cite>MATEUS 19:6</cite></blockquote>
            <div className="family-list">
              <div className="family-row"><span className="family-label">NOSSOS PAIS · 01</span><p>Ana Martins de Melo<br /><i>&amp;</i><br />Joaquim Lopes de Oliveira Filho</p></div>
              <div className="family-row"><span className="family-label">NOSSOS PAIS · 02</span><p>Geraldo Nunes de Brito<br /><i>&amp;</i><br />Luciene Santos</p></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="details-section" id="detalhes">
        <Reveal className="details-heading"><p className="section-no">02 <span>— A CELEBRAÇÃO</span></p><h2>Um dia feito<br /><em>para celebrar.</em></h2><p>Com muita alegria, queremos compartilhar esse momento tão especial com você.</p></Reveal>
        <div className="event-modules">
          <Reveal className="event-module"><span className="module-no">A / DATA</span><CalendarDays size={21} strokeWidth={1.3} /><strong>09 JAN<br />2027</strong><small>SÁBADO</small></Reveal>
          <Reveal className="event-module" delay={0.08}><span className="module-no">B / HORÁRIO</span><Clock3 size={21} strokeWidth={1.3} /><strong>16:00</strong><small>HORÁRIO DA CELEBRAÇÃO</small></Reveal>
          <Reveal className="event-module event-module--place" delay={0.16}><span className="module-no">C / LOCAL</span><MapPin size={21} strokeWidth={1.3} /><a className="event-place-link" href={MAP_URL} target="_blank" rel="noreferrer">{PLACE}</a><a href={MAP_URL} target="_blank" rel="noreferrer">VER NO MAPA <MoveUpRight size={13} /></a></Reveal>
        </div>
      </section>

      <section className="rsvp-section" id="presenca">
        <Reveal className="rsvp-intro"><p className="section-no">03 <span>— Presença</span></p><h2>Você faz parte<br /><em>desse dia.</em></h2><p>Conte pra gente se você vem. Vamos abrir uma mensagem para você enviar sua confirmação diretamente pelo WhatsApp.</p><div className="rsvp-signoff">Com carinho, <span>Maria &amp; Mateus</span></div></Reveal>
        <Reveal className="rsvp-form-wrap" delay={0.12}>
          <form className="rsvp-form" onSubmit={submitRsvp}>
            <h2 className="rsvp-form-heading">Confirme sua presença ate dia 22 de dezembro !!!</h2>
            <label className="field"><span>01 / SEU NOME</span><input name="name" type="text" placeholder="Nome completo" autoComplete="name" required maxLength={100} /></label>
            <label className="field"><span>02 / SEU TELEFONE</span><input name="guestPhone" type="tel" inputMode="tel" placeholder="(00) 00000-0000" autoComplete="tel" required maxLength={25} /></label>
            <label className="field"><span>03 / ACOMPANHANTES</span><select name="companions" defaultValue="0"><option value="0">Somente eu</option>{[1, 2, 3, 4, 5, 6].map((number) => <option key={number} value={number}>{number} acompanhante{number > 1 ? "s" : ""}</option>)}</select></label>
            <label className="field"><span>04 / UMA MENSAGEM <small>OPCIONAL</small></span><textarea name="message" rows={3} placeholder="Deixe um carinho para os noivos…" maxLength={500} /></label>
            <button className="whatsapp-button" type="submit"><MessageCircle size={18} /> ENVIAR PELO WHATSAPP <ArrowRight size={16} /></button>
          </form>
          <AnimatePresence>{rsvpMessage && <motion.p className="rsvp-status" role="status" initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{rsvpMessage}</motion.p>}</AnimatePresence>
          <p className="privacy-note"><Heart size={12} /> A confirmação só será enviada depois que você tocar em enviar no WhatsApp.</p>
        </Reveal>
      </section>

      <footer className="footer"><span className="footer-edition"> 09.01.2027</span><p className="footer-names">Maria  <i>&amp;</i> Mateus </p><p>Com amor, esperamos por você.</p><a href="#topo">VOLTAR AO TOPO ↑</a></footer>
    </main>
  );
}

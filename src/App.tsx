import {
  ArrowUpRight,
  Beer,
  Clock,
  Coffee,
  Cookie,
  CupSoda,
  MapPin,
  MessageCircle,
  Navigation,
  QrCode,
  ShoppingBasket,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import logoTiendaAylen from './assets/logo-tienda-aylen.jpg';
import {
  CATEGORIAS_PRODUCTOS,
  TIENDA_INFO,
  crearLinkWhatsApp,
  obtenerEstadoActual,
  type CategoriaProducto,
} from './data/tienda';

const ICONOS_CATEGORIA: Record<string, ReactNode> = {
  pan: <Coffee className="h-6 w-6" />,
  sodas: <CupSoda className="h-6 w-6" />,
  snacks: <Cookie className="h-6 w-6" />,
  recargas: <Smartphone className="h-6 w-6" />,
  'cerveza-gas': <Beer className="h-6 w-6" />,
  abarrotes: <ShoppingBasket className="h-6 w-6" />,
};

const ESTILOS_ACENTO: Record<
  CategoriaProducto['acento'],
  { icon: string; bar: string; chip: string }
> = {
  amber: {
    icon: 'bg-amber-100 text-amber-800 border-amber-300/70',
    bar: 'bg-amber-400',
    chip: 'bg-amber-50 text-amber-900 border-amber-200/80',
  },
  sky: {
    icon: 'bg-sky-100 text-sky-800 border-sky-300/70',
    bar: 'bg-sky-400',
    chip: 'bg-sky-50 text-sky-900 border-sky-200/80',
  },
  rose: {
    icon: 'bg-red-100 text-[#D91E24] border-red-300/70',
    bar: 'bg-[#D91E24]',
    chip: 'bg-red-50 text-[#8F1116] border-red-200/80',
  },
  teal: {
    icon: 'bg-emerald-100 text-emerald-800 border-emerald-300/70',
    bar: 'bg-emerald-500',
    chip: 'bg-emerald-50 text-emerald-900 border-emerald-200/80',
  },
  emerald: {
    icon: 'bg-orange-100 text-orange-800 border-orange-300/70',
    bar: 'bg-orange-400',
    chip: 'bg-orange-50 text-orange-900 border-orange-200/80',
  },
};

function RevealOnScroll({
  children,
  className = '',
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={visible && delayMs > 0 ? { animationDelay: `${delayMs}ms` } : undefined}
      className={`${visible ? 'animate-fade-in-up' : 'opacity-0'} ${className}`}
    >
      {children}
    </div>
  );
}

export function App() {
  const estado = obtenerEstadoActual();
  const whatsappGeneral = crearLinkWhatsApp(
    'Hola Tienda Aylen, vi su página en Google Maps y quería hacer una consulta.'
  );

  return (
    <div id="inicio" className="min-h-screen bg-[#FFFDF7] text-[#2D160E]">
      {/* Barra superior limpia y compacta en móvil */}
      <header className="sticky top-0 z-40 border-b border-amber-200/80 bg-[#FFFDF7]/95 backdrop-blur-md">
        <div className="awning-stripes h-1.5 w-full" aria-hidden="true" />
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-2.5 sm:px-6">
          <a href="#inicio" className="group flex shrink-0 items-center gap-2.5 sm:gap-3">
            <img
              src={logoTiendaAylen}
              alt="Logo Tienda Aylen"
              className="h-9 w-9 shrink-0 rounded-full border-2 border-[#D91E24] object-cover shadow-sm ring-2 ring-[#F5B81C]/70 transition group-hover:scale-105 sm:h-11 sm:w-11"
            />
            <span className="font-display whitespace-nowrap text-base font-bold tracking-tight text-[#D91E24] sm:text-lg">
              {TIENDA_INFO.nombre}
            </span>
          </a>

          <nav className="flex shrink-0 items-center gap-3.5 text-xs font-semibold text-[#5C3A2B] sm:gap-6 sm:text-sm">
            <a href="#productos" className="whitespace-nowrap transition hover:text-[#D91E24]">
              Productos
            </a>
            <a href="#ubicacion" className="whitespace-nowrap transition hover:text-[#D91E24]">
              <span className="sm:hidden">Ubicación</span>
              <span className="hidden sm:inline">Horarios y Ubicación</span>
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero cálido con degradado radial sutil y logo protagonista */}
        <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_#FDE68A_0%,_#FEF4D8_38%,_#FFFDF7_100%)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#F5B81C]/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[#D91E24]/10 blur-3xl"
          />

          <div className="relative mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              {/* Columna de texto y acciones */}
              <div className="animate-fade-in-up lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/80 bg-white/90 px-3.5 py-1.5 text-xs font-bold text-[#2D160E] shadow-xs backdrop-blur-sm">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      estado.abierto ? 'animate-pulse bg-emerald-500' : 'bg-[#D91E24]'
                    }`}
                  />
                  <span>{estado.etiqueta}</span>
                </div>

                <h1 className="font-display mt-5 text-4xl leading-[1.1] font-bold tracking-tight text-[#2D160E] sm:text-5xl">
                  Tu tienda de barrio en{' '}
                  <span className="text-[#D91E24]">Nuevo Amanecer</span>, abierta hasta las 11:30
                  p.m.
                </h1>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C3A2B] sm:text-lg">
                  Pasa por tus compras rápidas, sodas bien frías, cerveza, gas, recargas y tarjetas.
                  En la tarde recibimos pan fresco desde las 4:00 p.m.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={whatsappGeneral}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#16A34A] px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-emerald-900/15 transition hover:-translate-y-0.5 hover:bg-[#15803D] active:scale-[0.98]"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>Escribir por WhatsApp</span>
                  </a>

                  <a
                    href={TIENDA_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-2xl border-2 border-[#D91E24]/20 bg-white px-6 py-3.5 text-base font-bold text-[#D91E24] shadow-xs transition hover:-translate-y-0.5 hover:border-[#D91E24] hover:bg-red-50/60 active:scale-[0.98]"
                  >
                    <Navigation className="h-5 w-5" />
                    <span>Cómo llegar en Maps</span>
                  </a>
                </div>

                {/* Insignia de métodos de pago */}
                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-amber-300/80 bg-white/85 px-3.5 py-1.5 text-xs font-bold text-[#2D160E] shadow-xs">
                  <QrCode className="h-4 w-4 text-[#D91E24]" />
                  <span>Aceptamos Efectivo y QR</span>
                </div>
              </div>

              {/* Columna visual con el logo oficial */}
              <div
                className="animate-fade-in-up flex justify-center lg:col-span-5"
                style={{ animationDelay: '100ms' }}
              >
                <div className="relative flex flex-col items-center">
                  <div
                    aria-hidden="true"
                    className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#D91E24]/20 via-[#F5B81C]/35 to-amber-200/40 blur-2xl"
                  />

                  <div className="animate-float-slow relative rounded-full border-4 border-[#F5B81C] bg-white p-2 shadow-xl shadow-amber-900/15 ring-4 ring-[#D91E24]/15">
                    <img
                      src={logoTiendaAylen}
                      alt="Tienda Aylen - Tu tienda de barrio"
                      className="h-56 w-56 rounded-full object-cover sm:h-68 sm:w-68"
                    />
                  </div>

                  <div className="mt-4 flex flex-wrap justify-center gap-2 sm:mt-0">
                    <div className="flex items-center gap-1.5 rounded-full border border-red-200 bg-[#D91E24] px-3.5 py-1.5 text-xs font-bold text-white shadow-md sm:absolute sm:-right-2 sm:top-4">
                      <Clock className="h-3.5 w-3.5 text-amber-200" />
                      <span>8:00 a.m. – 11:30 p.m.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tarjetas de resumen rápido */}
            <div
              className="animate-fade-in-up mt-12 grid gap-3.5 sm:grid-cols-3"
              style={{ animationDelay: '180ms' }}
            >
              <div className="rounded-2xl border border-amber-200/90 bg-white/90 p-4 shadow-xs backdrop-blur-sm">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D91E24]">
                  <Clock className="h-4 w-4" />
                  <span>Horario diario</span>
                </div>
                <p className="mt-1.5 text-base font-extrabold text-[#2D160E]">
                  {TIENDA_INFO.horarioApertura} – {TIENDA_INFO.horarioCierre}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#6B4433]">Abierto todos los días</p>
              </div>

              <div className="rounded-2xl border border-amber-300 bg-gradient-to-br from-amber-50 to-amber-100/60 p-4 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
                  <Sparkles className="h-4 w-4 text-[#D91E24]" />
                  <span>Pan de la tarde</span>
                </div>
                <p className="mt-1.5 text-base font-extrabold text-[#2D160E]">Desde las 4:00 p.m.</p>
                <p className="mt-0.5 text-xs font-medium text-amber-900">
                  {estado.panDisponible
                    ? 'Horario de pan activo, consulta disponibilidad'
                    : 'Llega cada tarde desde las 4:00 p.m.'}
                </p>
              </div>

              <div className="rounded-2xl border border-amber-200/90 bg-white/90 p-4 shadow-xs backdrop-blur-sm">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D91E24]">
                  <MapPin className="h-4 w-4" />
                  <span>Ubicación</span>
                </div>
                <p className="mt-1.5 text-sm font-bold leading-snug text-[#2D160E]">
                  {TIENDA_INFO.direccion}
                </p>
              </div>
            </div>
          </div>

          {/* Franja de toldo inferior */}
          <div
            className="awning-stripes h-2.5 w-full border-t border-b border-red-900/10"
            aria-hidden="true"
          />
        </section>

        {/* Qué encuentras en la tienda (Grilla 3x2 simétrica) */}
        <section id="productos" className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <RevealOnScroll>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#D91E24] ring-1 ring-red-200">
                  Lo que tenemos para ti
                </span>
                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#2D160E] sm:text-4xl">
                  Todo lo que necesitas, cerca de casa
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5C3A2B] sm:text-base">
                  Si quieres confirmar si queda algún producto o preguntar antes de venir, tócalo y
                  escríbenos directo por WhatsApp.
                </p>
              </div>
            </div>
          </RevealOnScroll>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIAS_PRODUCTOS.map((item, index) => {
              const estilo = ESTILOS_ACENTO[item.acento];
              return (
                <RevealOnScroll key={item.id} delayMs={index * 60}>
                  <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-amber-200/80 bg-white p-5 shadow-xs transition duration-200 hover:-translate-y-1 hover:border-amber-300 hover:shadow-lg hover:shadow-amber-900/5">
                    <div
                      className={`absolute inset-x-0 top-0 h-1.5 ${estilo.bar}`}
                      aria-hidden="true"
                    />

                    <div>
                      <div className="mt-1 flex items-start justify-between gap-3">
                        <span
                          className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${estilo.icon}`}
                        >
                          {ICONOS_CATEGORIA[item.id]}
                        </span>
                        {item.destacado ? (
                          <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-900 ring-1 ring-amber-300/80">
                            {item.destacado}
                          </span>
                        ) : null}
                      </div>

                      <h3 className="font-display mt-4 text-xl font-bold text-[#2D160E]">
                        {item.titulo}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#5C3A2B]">
                        {item.descripcion}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.ejemplos.map((ejemplo) => (
                          <span
                            key={ejemplo}
                            className={`rounded-lg border px-2.5 py-0.5 text-xs font-semibold ${estilo.chip}`}
                          >
                            {ejemplo}
                          </span>
                        ))}
                      </div>
                    </div>

                    <a
                      href={crearLinkWhatsApp(item.consultaWhatsApp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50/80 px-4 py-2.5 text-sm font-bold text-emerald-900 transition hover:border-emerald-300 hover:bg-emerald-100"
                    >
                      <span className="inline-flex items-center gap-2">
                        <MessageCircle className="h-4 w-4 text-[#16A34A]" />
                        <span>Consultar por WhatsApp</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-emerald-700 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </article>
                </RevealOnScroll>
              );
            })}
          </div>
        </section>

        {/* Horarios y Ubicación */}
        <section id="ubicacion" className="border-t border-amber-200/80 bg-[#FEF7E5]/60">
          <div className="mx-auto grid max-w-5xl gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:items-center">
            <RevealOnScroll>
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900 ring-1 ring-amber-300">
                  Horarios y cómo llegar
                </span>
                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#2D160E] sm:text-4xl">
                  Encuéntranos en Nuevo Amanecer
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5C3A2B] sm:text-base">
                  Estamos sobre la avenida principal para que puedas pasar camino a casa o cuando
                  necesites algo de última hora en la noche.
                </p>

                <dl className="mt-6 space-y-3.5">
                  <div className="flex items-start gap-3.5 rounded-2xl border border-amber-200/90 bg-white p-4 shadow-xs">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#D91E24]">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#6B4433]">
                        Dirección
                      </dt>
                      <dd className="mt-0.5 text-sm font-bold text-[#2D160E]">
                        {TIENDA_INFO.direccion}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-2xl border border-amber-200/90 bg-white p-4 shadow-xs">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                      <Clock className="h-5 w-5" />
                    </span>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#6B4433]">
                        Horario de atención
                      </dt>
                      <dd className="mt-0.5 text-sm font-bold text-[#2D160E]">
                        Todos los días de {TIENDA_INFO.horarioApertura} a{' '}
                        {TIENDA_INFO.horarioCierre}
                      </dd>
                      <dd className="mt-1 text-xs font-semibold text-[#D91E24]">
                        Pan fresco: {TIENDA_INFO.horaPan}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-2xl border border-amber-200/90 bg-white p-4 shadow-xs">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-[#16A34A]">
                      <MessageCircle className="h-5 w-5" />
                    </span>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#6B4433]">
                        WhatsApp Business
                      </dt>
                      <dd className="mt-0.5 text-sm font-bold text-[#2D160E]">
                        {TIENDA_INFO.telefonoDisplay}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </RevealOnScroll>

            {/* Tarjeta visual de ubicación con mapa embebido y acceso rápido */}
            <RevealOnScroll delayMs={100}>
              <div className="relative overflow-hidden rounded-3xl border-2 border-amber-300 bg-white p-6 shadow-md shadow-amber-900/5 sm:p-8">
                <div className="awning-stripes absolute inset-x-0 top-0 h-2" aria-hidden="true" />

                <div className="mt-2 flex items-center gap-4">
                  <img
                    src={logoTiendaAylen}
                    alt="Tienda Aylen"
                    className="h-14 w-14 rounded-full border-2 border-[#D91E24] object-cover shadow-sm"
                  />
                  <div>
                    <span className="font-display block text-lg font-bold text-[#D91E24]">
                      {TIENDA_INFO.nombre}
                    </span>
                    <span className="text-xs font-semibold text-[#6B4433]">
                      Atención rápida y cercana
                    </span>
                  </div>
                </div>

                <h3 className="font-display mt-4 text-xl font-bold text-[#2D160E]">
                  ¿Vienes en camino o quieres consultar primero?
                </h3>

                {/* Espacio visual para mapa de Google Maps embebido */}
                <div className="mt-4 overflow-hidden rounded-2xl border border-amber-200 bg-amber-50/40 shadow-inner">
                  <iframe
                    title="Mapa de ubicación de Tienda Aylen en Nuevo Amanecer"
                    src="https://maps.google.com/maps?q=Av.%20Principal%20Nuevo%20Amanecer&t=&z=16&ie=UTF8&iwloc=&output=embed"
                    className="h-48 w-full border-0 sm:h-52"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>

                <div className="mt-5 flex flex-col gap-3">
                  <a
                    href={TIENDA_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#D91E24] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#B91C1C]"
                  >
                    <MapPin className="h-4 w-4" />
                    <span>Abrir ubicación en Google Maps</span>
                  </a>

                  <a
                    href={whatsappGeneral}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-emerald-500/30 bg-emerald-50 px-5 py-3.5 text-sm font-bold text-emerald-900 transition hover:bg-emerald-100"
                  >
                    <MessageCircle className="h-4 w-4 text-[#16A34A]" />
                    <span>Chatear al {TIENDA_INFO.telefonoDisplay}</span>
                  </a>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>
      </main>

      {/* Footer de marca */}
      <footer className="bg-[#2D160E] py-10 text-amber-100/90">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-4 text-center sm:px-6">
          <img
            src={logoTiendaAylen}
            alt="Logo Tienda Aylen"
            className="h-14 w-14 rounded-full border-2 border-[#F5B81C] object-cover shadow-md"
          />
          <div>
            <p className="font-display text-lg font-bold text-white">
              {TIENDA_INFO.nombre} · Nuevo Amanecer
            </p>
            <p className="mt-1 text-xs text-amber-200/80">{TIENDA_INFO.direccion}</p>
            <p className="mt-1 text-xs text-amber-200/80">
              Atención diaria de {TIENDA_INFO.horarioApertura} a {TIENDA_INFO.horarioCierre} ·
              WhatsApp {TIENDA_INFO.telefonoDisplay}
            </p>
            <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-amber-200">
              <QrCode className="h-3.5 w-3.5 text-[#F5B81C]" />
              <span>Aceptamos Efectivo y QR</span>
            </p>
          </div>

          <nav
            aria-label="Navegación rápida del pie de página"
            className="mt-1 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-amber-200/90"
          >
            <a href="#inicio" className="transition hover:text-white">
              Inicio
            </a>
            <span aria-hidden="true">·</span>
            <a href="#productos" className="transition hover:text-white">
              Productos
            </a>
            <span aria-hidden="true">·</span>
            <a href="#ubicacion" className="transition hover:text-white">
              Horarios y Ubicación
            </a>
          </nav>
        </div>
      </footer>

      {/* Botón flotante de WhatsApp */}
      <a
        href={whatsappGeneral}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir a Tienda Aylen por WhatsApp"
        className="fixed right-4 bottom-4 z-50 inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-950/30 ring-2 ring-white transition hover:scale-105 hover:bg-[#15803D] active:scale-95 sm:right-6 sm:bottom-6"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}

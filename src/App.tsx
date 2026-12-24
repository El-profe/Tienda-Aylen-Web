import {
  Clock,
  Coffee,
  Cookie,
  CupSoda,
  MapPin,
  MessageCircle,
  Navigation,
  ShoppingBasket,
  Smartphone,
  Sparkles,
  Store,
} from 'lucide-react';
import type { ReactNode } from 'react';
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
  abarrotes: <ShoppingBasket className="h-6 w-6" />,
};

const ESTILOS_ACENTO: Record<CategoriaProducto['acento'], string> = {
  amber: 'bg-amber-100 text-amber-800 border-amber-200',
  sky: 'bg-sky-100 text-sky-800 border-sky-200',
  rose: 'bg-rose-100 text-rose-800 border-rose-200',
  teal: 'bg-teal-100 text-teal-800 border-teal-200',
  emerald: 'bg-emerald-100 text-emerald-800 border-emerald-200',
};

export function App() {
  const estado = obtenerEstadoActual();
  const whatsappGeneral = crearLinkWhatsApp(
    'Hola Tienda Aylen, vi su página en Google Maps y quería hacer una consulta.'
  );

  return (
    <div className="min-h-screen bg-stone-50 text-slate-900">
      {/* Barra superior */}
      <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700 text-white shadow-sm">
              <Store className="h-5 w-5" />
            </span>
            <div>
              <span className="block text-base font-extrabold tracking-tight text-slate-900">
                {TIENDA_INFO.nombre}
              </span>
              <span className="block text-xs font-medium text-slate-500">Nuevo Amanecer</span>
            </div>
          </a>

          <div className="flex items-center gap-2.5">
            <span
              className={`hidden items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold sm:inline-flex ${
                estado.abierto
                  ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200'
                  : 'bg-slate-100 text-slate-600 ring-1 ring-slate-200'
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  estado.abierto ? 'bg-emerald-500' : 'bg-slate-400'
                }`}
              />
              {estado.etiqueta}
            </span>

            <a
              href={whatsappGeneral}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-stone-200 bg-gradient-to-b from-teal-900 via-teal-800 to-teal-900 text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-amber-400/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-teal-400/15 blur-3xl"
          />

          <div className="relative mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-teal-50 backdrop-blur-sm">
              <span
                className={`h-2 w-2 rounded-full ${
                  estado.abierto ? 'bg-emerald-400' : 'bg-amber-300'
                }`}
              />
              <span>{estado.etiqueta}</span>
            </div>

            <h1 className="mt-5 max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
              Tu tienda de barrio en Nuevo Amanecer, abierta hasta las 23:30
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-teal-100 sm:text-lg">
              Pasa por tus compras rápidas, sodas frías, snacks, recargas y tarjetas. En la tarde
              recibimos <strong className="font-semibold text-amber-200">pan fresco desde las 4:00 p.m.</strong>
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={whatsappGeneral}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-emerald-500 px-6 py-3.5 text-base font-bold text-slate-950 shadow-lg shadow-emerald-950/20 transition hover:bg-emerald-400 active:scale-[0.98]"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Escribir por WhatsApp</span>
              </a>

              <a
                href={TIENDA_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl border border-white/25 bg-white/10 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 active:scale-[0.98]"
              >
                <Navigation className="h-5 w-5" />
                <span>Cómo llegar en Google Maps</span>
              </a>
            </div>

            {/* Resumen rápido */}
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-200">
                  <Clock className="h-4 w-4" />
                  <span>Horario diario</span>
                </div>
                <p className="mt-1.5 text-base font-bold text-white">
                  {TIENDA_INFO.horarioApertura} – {TIENDA_INFO.horarioCierre}
                </p>
                <p className="mt-0.5 text-xs text-teal-100/90">Abierto todos los días</p>
              </div>

              <div className="rounded-2xl border border-amber-300/30 bg-amber-400/15 p-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-200">
                  <Sparkles className="h-4 w-4" />
                  <span>Pan de la tarde</span>
                </div>
                <p className="mt-1.5 text-base font-bold text-white">Desde las 4:00 p.m.</p>
                <p className="mt-0.5 text-xs text-amber-100/90">
                  {estado.panDisponible
                    ? 'Horario de pan activo, consulta disponibilidad'
                    : 'Llega cada tarde desde las 16:00'}
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-200">
                  <MapPin className="h-4 w-4" />
                  <span>Ubicación</span>
                </div>
                <p className="mt-1.5 text-sm font-bold leading-snug text-white">
                  {TIENDA_INFO.direccion}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Qué encuentras en la tienda */}
        <section id="productos" className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
              Lo que tenemos para ti
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Todo lo que necesitas, cerca de casa
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Si quieres confirmar si queda algún producto o preguntar antes de venir, tócalo y
              escríbenos directo por WhatsApp.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIAS_PRODUCTOS.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border ${ESTILOS_ACENTO[item.acento]}`}
                    >
                      {ICONOS_CATEGORIA[item.id]}
                    </span>
                    {item.destacado ? (
                      <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800 ring-1 ring-amber-200">
                        {item.destacado}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-slate-900">{item.titulo}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.descripcion}
                  </p>
                </div>

                <a
                  href={crearLinkWhatsApp(item.consultaWhatsApp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Consultar por WhatsApp</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* Horarios y Ubicación */}
        <section id="ubicacion" className="border-t border-stone-200 bg-white">
          <div className="mx-auto grid max-w-5xl gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
                Horarios y cómo llegar
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Encuéntranos en Nuevo Amanecer
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Estamos sobre la avenida principal para que puedas pasar camino a casa o cuando
                necesites algo de última hora en la noche.
              </p>

              <dl className="mt-6 space-y-4">
                <div className="flex items-start gap-3.5 rounded-2xl border border-stone-200 bg-stone-50 p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Dirección
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-slate-900">
                      {TIENDA_INFO.direccion}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-stone-200 bg-stone-50 p-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Horario de atención
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-slate-900">
                      Todos los días de {TIENDA_INFO.horarioApertura} a {TIENDA_INFO.horarioCierre}
                    </dd>
                    <dd className="mt-1 text-xs font-medium text-amber-700">
                      Pan fresco: {TIENDA_INFO.horaPan}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-stone-200 bg-stone-50 p-4">
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      WhatsApp Business
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-slate-900">
                      {TIENDA_INFO.telefonoDisplay}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Tarjeta visual de acceso rápido */}
            <div className="rounded-3xl border border-teal-200 bg-gradient-to-br from-teal-50 via-white to-amber-50 p-6 shadow-sm sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-700 text-white">
                <Navigation className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-extrabold text-slate-900">
                ¿Vienes en camino o quieres consultar primero?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Abre nuestra ubicación exacta en Google Maps o mándanos un mensaje para confirmar
                pan, sodas frías o recargas.
              </p>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={TIENDA_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-teal-700 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-teal-800"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Abrir ubicación en Google Maps</span>
                </a>

                <a
                  href={whatsappGeneral}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-emerald-300 bg-emerald-50 px-5 py-3.5 text-sm font-bold text-emerald-900 transition hover:bg-emerald-100"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chatear al {TIENDA_INFO.telefonoDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-stone-100 py-8 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <p className="font-semibold text-slate-700">
            {TIENDA_INFO.nombre} · {TIENDA_INFO.direccion}
          </p>
          <p className="mt-1">
            Atención diaria de {TIENDA_INFO.horarioApertura} a {TIENDA_INFO.horarioCierre} ·
            WhatsApp {TIENDA_INFO.telefonoDisplay}
          </p>
        </div>
      </footer>

      {/* Botón flotante de WhatsApp */}
      <a
        href={whatsappGeneral}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir a Tienda Aylen por WhatsApp"
        className="fixed right-4 bottom-4 z-50 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-950/20 transition hover:bg-emerald-400 active:scale-95 sm:right-6 sm:bottom-6"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}

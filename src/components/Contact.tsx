import { Phone, MapPin, Globe, Heart, AlertCircle } from 'lucide-react';

const resources = [
  {
    icon: Phone,
    title: 'Línea de la Salud',
    detail: '113',
    sub: 'MINSA — Gratuito, 24 horas',
    color: 'bg-sage-100 text-sage-600',
    highlight: true,
  },
  {
    icon: MapPin,
    title: 'Centro de Salud más cercano',
    detail: 'ww2.minsa.gob.pe',
    sub: 'Encuentra tu establecimiento MINSA',
    color: 'bg-sky-100 text-sky-600',
    highlight: false,
  },
  {
    icon: Globe,
    title: 'SIS — Seguro Integral de Salud',
    detail: 'sis.gob.pe',
    sub: 'Atención prenatal gratuita asegurada',
    color: 'bg-blush-100 text-blush-500',
    highlight: false,
  },
  {
    icon: Heart,
    title: 'Programa de Suplementación MINSA',
    detail: 'Gratuito en centros de salud',
    sub: 'Hierro y ácido fólico sin costo',
    color: 'bg-peach-100 text-peach-600',
    highlight: false,
  },
];

const rights = [
  'Atención prenatal gratuita en establecimientos MINSA con SIS',
  'Suplementos de hierro y ácido fólico sin costo',
  'Orientación nutricional durante el embarazo',
  'Control prenatal mínimo de 6 visitas',
  'Parto institucional gratuito',
  'Atención postparto y planificación familiar',
];

export default function Contact() {
  return (
    <section id="contacto" className="py-20 bg-blush-50/30 dark:bg-warm-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-sage-100 text-sage-600 text-xs font-semibold px-4 py-2 rounded-full mb-4">
            <Phone size={14} />
            Ayuda y contacto
          </div>
          <h2 className="section-title mb-4">¿Necesitas ayuda médica?</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            No estás sola. Perú cuenta con servicios de salud pública gratuitos para gestantes. Conoce tus opciones.
          </p>
        </div>

        {/* Emergency */}
        <div className="bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800 rounded-3xl p-6 mb-10 flex items-start gap-4">
          <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center flex-shrink-0">
            <AlertCircle size={24} className="text-red-500" />
          </div>
          <div>
            <h3 className="font-bold text-red-700 dark:text-red-400 text-lg mb-1">En caso de emergencia</h3>
            <p className="text-sm text-red-500 dark:text-red-300 mb-2">
              Si presentas dificultad grave para respirar, desmayo, sangrado abundante o dolor intenso:
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="tel:113" className="bg-red-500 text-white font-bold px-6 py-2.5 rounded-full text-sm hover:bg-red-600 transition-colors">
                Llamar al 113
              </a>
              <a href="tel:106" className="bg-white dark:bg-warm-800 text-red-500 font-bold px-6 py-2.5 rounded-full text-sm border-2 border-red-300 hover:bg-red-50 transition-colors">
                SAMU: 106
              </a>
            </div>
          </div>
        </div>

        {/* Resources */}
        <div className="grid sm:grid-cols-2 gap-5 mb-12">
          {resources.map((r, i) => (
            <div
              key={i}
              className={`card border ${r.highlight ? 'border-sage-300 bg-sage-50/50 dark:bg-sage-900/10' : 'border-warm-100 dark:border-warm-700'} flex items-center gap-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${r.color}`}>
                <r.icon size={22} />
              </div>
              <div>
                <h4 className="font-bold text-warm-800 dark:text-warm-100 text-sm">{r.title}</h4>
                <p className={`font-semibold text-base ${r.highlight ? 'text-sage-600 text-xl' : 'text-warm-700 dark:text-warm-200'}`}>{r.detail}</p>
                <p className="text-xs text-warm-400">{r.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Rights */}
        <div className="card border border-sky-200 dark:border-warm-700 bg-sky-50/50 dark:bg-sky-900/10">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center">
              <Heart size={20} className="text-sky-500" />
            </div>
            <h3 className="font-bold text-warm-800 dark:text-warm-100">Tus derechos como gestante en Perú</h3>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {rights.map((r) => (
              <div key={r} className="flex items-start gap-2.5">
                <div className="w-5 h-5 bg-sky-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-sky-400 rounded-full" />
                </div>
                <p className="text-sm text-warm-600 dark:text-warm-300">{r}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

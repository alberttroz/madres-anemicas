import { Shield, Pill, Calendar, CheckCircle } from 'lucide-react';

const supplements = [
  {
    name: 'Sulfato Ferroso',
    dose: '60 mg de hierro elemental',
    when: 'Diariamente, en ayunas o 1h antes de comer',
    color: 'border-blush-200 bg-blush-50 dark:bg-blush-900/10',
    badge: 'bg-blush-100 text-blush-600',
    icon: '💊',
    tips: [
      'Tomarlo con jugo de naranja mejora absorción',
      'Puede causar náuseas: tomarlo con poca comida',
      'Las heces pueden tornarse oscuras (es normal)',
      'No tomar con leche o café',
    ],
  },
  {
    name: 'Ácido Fólico',
    dose: '0.4–0.8 mg diarios',
    when: 'Desde antes del embarazo y durante todo el primer trimestre',
    color: 'border-sage-200 bg-sage-50 dark:bg-sage-900/10',
    badge: 'bg-sage-100 text-sage-600',
    icon: '🌿',
    tips: [
      'Previene defectos del tubo neural del bebé',
      'Iniciar idealmente 3 meses antes del embarazo',
      'Disponible gratuitamente en centros de salud MINSA',
      'También en alimentos como hígado, espinaca y aguacate',
    ],
  },
];

const timeline = [
  { week: 'Semana 1-12', title: 'Primer trimestre', action: 'Iniciar ácido fólico y hierro desde la 1ra consulta prenatal', color: 'bg-sky-400' },
  { week: 'Semana 13-26', title: 'Segundo trimestre', action: 'Continuar suplementación, hemograma de control, ajustar dosis si necesario', color: 'bg-blush-400' },
  { week: 'Semana 27-36', title: 'Tercer trimestre', action: 'Control mensual de hemoglobina, aumentar hierro si hay anemia leve', color: 'bg-peach-400' },
  { week: 'Semana 37-40', title: 'Preparto', action: 'Mantener suplementación, hemograma previo al parto, preparación', color: 'bg-sage-400' },
  { week: 'Posparto', title: 'Tras el parto', action: 'Continuar hierro 3 meses postparto, especialmente si hay lactancia', color: 'bg-lavender-400' },
];

const habits = [
  { icon: '🚶‍♀️', title: 'Actividad física suave', desc: 'Caminatas de 20-30 min, yoga prenatal' },
  { icon: '💧', title: 'Hidratación', desc: 'Al menos 8 vasos de agua al día' },
  { icon: '😴', title: 'Descanso adecuado', desc: '8-9 horas de sueño, siesta si es posible' },
  { icon: '🏥', title: 'Controles prenatales', desc: 'Mínimo 6 controles durante el embarazo' },
  { icon: '🚭', title: 'Evitar alcohol y tabaco', desc: 'Afectan gravemente la absorción de hierro' },
  { icon: '☀️', title: 'Vitamina D', desc: '15 min de sol por la mañana mejora absorción' },
];

export default function Prevention() {
  return (
    <section id="prevencion" className="py-20 bg-sky-50/50 dark:bg-warm-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-sky-100 dark:bg-sky-900/30 text-sky-500 text-xs font-semibold px-4 py-2 rounded-full mb-4">
            <Shield size={14} />
            Prevención y suplementación
          </div>
          <h2 className="section-title mb-4">Cómo prevenir la anemia</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            La prevención es la mejor herramienta. Con suplementación adecuada y hábitos saludables, puedes proteger tu salud y la de tu bebé.
          </p>
        </div>

        {/* Supplements */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {supplements.map((s) => (
            <div key={s.name} className={`card border-2 ${s.color}`}>
              <div className="flex items-start gap-4 mb-5">
                <div className="text-3xl">{s.icon}</div>
                <div>
                  <span className={`tag text-xs mb-1 ${s.badge}`}>
                    <Pill size={11} />
                    Suplemento
                  </span>
                  <h3 className="font-bold text-warm-800 dark:text-warm-100 text-lg">{s.name}</h3>
                  <p className="text-sm text-warm-500 dark:text-warm-400">{s.dose}</p>
                </div>
              </div>
              <div className="bg-white/60 dark:bg-warm-700/40 rounded-2xl p-3 mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <Calendar size={14} className="text-warm-400" />
                  <span className="text-xs font-semibold text-warm-600 dark:text-warm-300">Cuándo tomarlo</span>
                </div>
                <p className="text-xs text-warm-500 dark:text-warm-400">{s.when}</p>
              </div>
              <ul className="space-y-2">
                {s.tips.map((tip) => (
                  <li key={tip} className="flex items-start gap-2 text-xs text-warm-500 dark:text-warm-300">
                    <CheckCircle size={13} className="text-sage-400 flex-shrink-0 mt-0.5" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="mb-16">
          <h3 className="text-xl font-bold text-warm-800 dark:text-warm-100 mb-8 text-center">Suplementación por etapas del embarazo</h3>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-warm-200 dark:bg-warm-700" />
            <div className="space-y-6">
              {timeline.map((t, i) => (
                <div key={i} className="relative flex items-start gap-6 pl-16">
                  <div className={`absolute left-4 w-5 h-5 ${t.color} rounded-full border-4 border-white dark:border-warm-900 shadow-md`} />
                  <div className="card flex-1 hover:shadow-lg transition-all">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-xs font-mono bg-warm-100 dark:bg-warm-700 text-warm-500 px-2 py-0.5 rounded-full">{t.week}</span>
                      <h4 className="font-bold text-warm-800 dark:text-warm-100 text-sm">{t.title}</h4>
                    </div>
                    <p className="text-sm text-warm-500 dark:text-warm-300">{t.action}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Healthy habits */}
        <div>
          <h3 className="text-xl font-bold text-warm-800 dark:text-warm-100 mb-8 text-center">Hábitos que marcan la diferencia</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {habits.map((h) => (
              <div key={h.title} className="card border border-warm-100 dark:border-warm-700 flex items-center gap-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="text-2xl flex-shrink-0">{h.icon}</div>
                <div>
                  <h4 className="font-semibold text-warm-800 dark:text-warm-100 text-sm mb-0.5">{h.title}</h4>
                  <p className="text-xs text-warm-500 dark:text-warm-400">{h.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { AlertCircle, Droplets, Baby, Zap } from 'lucide-react';

const levels = [
  { label: 'Leve', range: '10–10.9 g/dL', color: 'bg-peach-100 border-peach-300 text-peach-600', bar: 'bg-peach-300', w: 'w-2/3' },
  { label: 'Moderada', range: '7–9.9 g/dL', color: 'bg-rose-100 border-rose-300 text-rose-500', bar: 'bg-rose-400', w: 'w-1/2' },
  { label: 'Severa', range: '< 7 g/dL', color: 'bg-red-100 border-red-300 text-red-500', bar: 'bg-red-400', w: 'w-1/3' },
];

const risks = [
  { icon: Baby, title: 'Para el bebé', items: ['Bajo peso al nacer', 'Parto prematuro', 'Bajo desarrollo cognitivo', 'Menor reserva de hierro'] },
  { icon: Zap, title: 'Para la mamá', items: ['Fatiga extrema', 'Mayor riesgo en el parto', 'Depresión postparto', 'Sistema inmune debilitado'] },
];

export default function WhatIsAnemia() {
  return (
    <section id="que-es" className="py-20 bg-white dark:bg-warm-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-sky-100 dark:bg-sky-900/30 text-sky-500 text-xs font-semibold px-4 py-2 rounded-full mb-4">
            <Droplets size={14} />
            Información básica
          </div>
          <h2 className="section-title mb-4">¿Qué es la anemia en el embarazo?</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            La anemia ocurre cuando la sangre no tiene suficientes glóbulos rojos sanos para transportar el oxígeno que necesitan tú y tu bebé.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <div className="card border border-sky-100 dark:border-warm-700 mb-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-sky-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Droplets size={22} className="text-sky-500" />
                </div>
                <div>
                  <h3 className="font-bold text-warm-800 dark:text-warm-100 mb-2 text-lg">Hemoglobina baja en gestantes</h3>
                  <p className="text-warm-500 dark:text-warm-300 text-sm leading-relaxed">
                    Una gestante tiene anemia cuando su nivel de hemoglobina es <strong>menor a 11 g/dL</strong> en el primer y tercer trimestre, o <strong>menor a 10.5 g/dL</strong> en el segundo trimestre.
                  </p>
                </div>
              </div>
            </div>

            <div className="card border border-blush-100 dark:border-warm-700">
              <h4 className="font-bold text-warm-800 dark:text-warm-100 mb-4">Niveles de anemia</h4>
              <div className="space-y-4">
                {levels.map((l) => (
                  <div key={l.label} className={`border rounded-2xl p-4 ${l.color}`}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-sm">{l.label}</span>
                      <span className="text-xs font-mono bg-white/60 px-2 py-0.5 rounded-full">{l.range}</span>
                    </div>
                    <div className="w-full bg-white/50 rounded-full h-2">
                      <div className={`${l.bar} h-2 rounded-full ${l.w}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <img
              src="https://images.pexels.com/photos/5214958/pexels-photo-5214958.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Médico revisando a gestante"
              className="w-full rounded-3xl shadow-xl object-cover mb-6"
              style={{ height: '260px' }}
            />

            <div className="bg-blush-50 dark:bg-warm-800 rounded-3xl p-5 border border-blush-100 dark:border-warm-700 flex items-start gap-3">
              <AlertCircle size={20} className="text-blush-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-warm-600 dark:text-warm-300 leading-relaxed">
                <strong>¿Sabías que?</strong> En Perú, la anemia ferropénica (por falta de hierro) es la causa más frecuente durante el embarazo. El hierro es esencial para formar los glóbulos rojos que llevan oxígeno a ti y a tu bebé.
              </p>
            </div>
          </div>
        </div>

        {/* Risks */}
        <div>
          <h3 className="text-xl font-bold text-warm-700 dark:text-warm-200 text-center mb-8">¿Por qué es importante atenderla?</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {risks.map((r) => (
              <div key={r.title} className="card border border-warm-100 dark:border-warm-700 hover:shadow-lg transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-blush-100 rounded-xl flex items-center justify-center">
                    <r.icon size={20} className="text-blush-500" />
                  </div>
                  <h4 className="font-bold text-warm-800 dark:text-warm-100">{r.title}</h4>
                </div>
                <ul className="space-y-2">
                  {r.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-warm-500 dark:text-warm-300">
                      <div className="w-1.5 h-1.5 bg-blush-400 rounded-full flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

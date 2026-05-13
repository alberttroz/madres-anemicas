import { useState } from 'react';
import { BookOpen, FlaskConical, GraduationCap, ChevronDown, ChevronUp } from 'lucide-react';

const topics = [
  {
    title: 'Fisiopatología de la anemia ferropénica',
    content: `La anemia ferropénica en gestantes se produce por un desequilibrio entre los requerimientos aumentados de hierro y su disponibilidad. Durante el embarazo, los requerimientos de hierro aumentan de ~1 mg/día a ~7-8 mg/día en el tercer trimestre.

La deficiencia de hierro afecta la síntesis de hemoglobina (proteína transportadora de O₂), eritropoyesis y función de citocromos mitocondriales. La hepcidina —hormona reguladora del metabolismo del hierro— disminuye durante el embarazo para favorecer la absorción intestinal de hierro.`,
    badge: 'Bioquímica',
    color: 'bg-sky-100 text-sky-600',
  },
  {
    title: 'Diagnóstico y valores de referencia',
    content: `Según la OMS y MINSA Perú:
• Hemoglobina < 11 g/dL (1er y 3er trimestre) o < 10.5 g/dL (2do trimestre)
• Ferritina sérica < 12 μg/L (depleción de reservas)
• Saturación de transferrina < 15%
• VCM (Volumen Corpuscular Medio) < 80 fL en anemia microcítica
• CHCM (Concentración de Hemoglobina Corpuscular Media) < 32 g/dL

Ajuste por altitud: Por cada 1000 metros sobre el nivel del mar, se suma ~0.3 g/dL al valor de referencia.`,
    badge: 'Laboratorio',
    color: 'bg-lavender-100 text-lavender-500',
  },
  {
    title: 'Tratamiento farmacológico según MINSA',
    content: `Protocolo oficial MINSA Perú (Resolución Ministerial 069-2016):

Anemia leve-moderada:
• Sulfato ferroso 300 mg (60 mg de hierro elemental) VO c/12h en ayunas
• Ácido fólico 0.5 mg/día
• Vitamina C 500 mg c/24h para mejorar absorción
• Control con hemograma en 4 semanas

Anemia severa (Hb < 7 g/dL):
• Evaluación por especialista
• Considerar hierro parenteral (sacarato de hierro III)
• Posible transfusión si Hb < 6 g/dL con compromiso hemodinámico`,
    badge: 'Farmacología',
    color: 'bg-peach-100 text-peach-600',
  },
  {
    title: 'Consecuencias perinatales y neonatales',
    content: `La anemia materna se asocia con múltiples resultados adversos:

Maternos: Preeclampsia (OR: 1.7), parto pretérmino (OR: 2.0), hemorragia postparto, mayor mortalidad materna, depresión postparto.

Fetales/neonatales: Restricción del crecimiento intrauterino (RCIU), bajo peso al nacer (<2500g), prematuridad, bajas reservas de hierro al nacer, anemia neonatal, retraso en el desarrollo neurológico.

A largo plazo: Menor coeficiente intelectual, peor rendimiento escolar, mayor susceptibilidad a infecciones.`,
    badge: 'Perinatología',
    color: 'bg-sage-100 text-sage-600',
  },
  {
    title: 'Epidemiología en el Perú',
    content: `Según ENDES 2022:
• Prevalencia de anemia en gestantes: 43.4% a nivel nacional
• Sierra: 58.2% (mayor altitud = mayor prevalencia)
• Selva: 52.3%
• Lima y Callao: 26.1%

Factores de riesgo identificados:
• Área rural (OR: 2.3)
• Menor nivel educativo (OR: 1.8)
• Multiparidad ≥3 (OR: 2.1)
• Bajo acceso a servicios de salud
• Alimentación baja en hierro hemínico
• Intervalos intergenésicos < 2 años`,
    badge: 'Epidemiología',
    color: 'bg-blush-100 text-blush-500',
  },
];

const resources = [
  { title: 'Guía Técnica MINSA - Suplementación con Hierro', type: 'PDF oficial', icon: '📄' },
  { title: 'OMS: Directrices sobre anemia gestacional', type: 'Guía internacional', icon: '🌐' },
  { title: 'ENDES 2022 - Salud materna en Perú', type: 'Estadísticas', icon: '📊' },
  { title: 'Manual de nutrición prenatal - MINSA Perú', type: 'Manual oficial', icon: '📋' },
];

export default function EducativeArea() {
  const [openTopic, setOpenTopic] = useState<number | null>(null);

  return (
    <section id="estudiantes" className="py-20 bg-white dark:bg-warm-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-lavender-100 text-lavender-500 text-xs font-semibold px-4 py-2 rounded-full mb-4">
            <GraduationCap size={14} />
            Área educativa
          </div>
          <h2 className="section-title mb-4">Para estudiantes de salud</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Material de referencia clínica y epidemiológica sobre anemia gestacional. Información técnica respaldada por evidencia.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center">
                <BookOpen size={20} className="text-sky-500" />
              </div>
              <h3 className="text-lg font-bold text-warm-800 dark:text-warm-100">Temas clínicos</h3>
            </div>
            <div className="space-y-3">
              {topics.map((t, i) => (
                <div key={i} className="card border border-warm-100 dark:border-warm-700 overflow-hidden">
                  <button
                    onClick={() => setOpenTopic(openTopic === i ? null : i)}
                    className="w-full flex items-center justify-between gap-4 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`tag text-xs ${t.color}`}>
                        <FlaskConical size={11} />
                        {t.badge}
                      </span>
                      <span className="font-semibold text-warm-800 dark:text-warm-100 text-sm">{t.title}</span>
                    </div>
                    {openTopic === i ? (
                      <ChevronUp size={16} className="text-warm-400 flex-shrink-0" />
                    ) : (
                      <ChevronDown size={16} className="text-warm-400 flex-shrink-0" />
                    )}
                  </button>
                  {openTopic === i && (
                    <div className="mt-4 pt-4 border-t border-warm-100 dark:border-warm-700 animate-fade-in">
                      <pre className="text-xs text-warm-600 dark:text-warm-300 whitespace-pre-wrap leading-relaxed font-sans">{t.content}</pre>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="card border border-lavender-200 dark:border-warm-700 mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-lavender-100 rounded-lg flex items-center justify-center">
                  <BookOpen size={16} className="text-lavender-500" />
                </div>
                <h4 className="font-bold text-warm-800 dark:text-warm-100 text-sm">Recursos recomendados</h4>
              </div>
              <div className="space-y-3">
                {resources.map((r) => (
                  <div key={r.title} className="flex items-start gap-3 p-3 bg-warm-50 dark:bg-warm-700/50 rounded-xl">
                    <span className="text-xl flex-shrink-0">{r.icon}</span>
                    <div>
                      <p className="text-xs font-semibold text-warm-700 dark:text-warm-200 leading-tight mb-0.5">{r.title}</p>
                      <p className="text-xs text-warm-400">{r.type}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card border border-sage-200 dark:border-warm-700 bg-sage-50/50 dark:bg-sage-900/10">
              <h4 className="font-bold text-warm-800 dark:text-warm-100 text-sm mb-3">Valores normales rápidos</h4>
              <div className="space-y-2">
                {[
                  { label: 'Hb normal gestante', value: '≥ 11 g/dL' },
                  { label: 'Ferritina normal', value: '> 12 μg/L' },
                  { label: 'Sat. transferrina', value: '> 15%' },
                  { label: 'VCM normal', value: '80-96 fL' },
                  { label: 'Hierro diario recomendado', value: '27 mg/día' },
                ].map((v) => (
                  <div key={v.label} className="flex justify-between items-center">
                    <span className="text-xs text-warm-500 dark:text-warm-400">{v.label}</span>
                    <span className="text-xs font-mono font-bold text-sage-600 bg-sage-100 dark:bg-sage-900/30 px-2 py-0.5 rounded-full">{v.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

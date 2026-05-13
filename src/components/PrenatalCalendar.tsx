import { useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

interface Week {
  week: number;
  title: string;
  iron: string;
  folic: string;
  lab?: string;
  tip: string;
  color: string;
}

const weeks: Week[] = [
  { week: 4, title: 'Confirmación', iron: 'Iniciar 60mg', folic: 'Iniciar 0.4mg', tip: 'Primera consulta prenatal. Solicitar hemograma basal.', color: 'bg-sky-100 border-sky-200 text-sky-600' },
  { week: 8, title: 'Control inicial', iron: 'Continuar', folic: 'Continuar', lab: 'Hemograma', tip: 'Evaluar tolerancia al hierro. Hemograma de control.', color: 'bg-blush-100 border-blush-200 text-blush-500' },
  { week: 12, title: 'Fin 1er trimestre', iron: 'Continuar', folic: 'Continuar', tip: 'Ecografía 1er trimestre. Dosaje de ferritina si hay síntomas.', color: 'bg-lavender-100 border-lavender-200 text-lavender-500' },
  { week: 16, title: '2do trimestre', iron: 'Continuar', folic: '0.5mg si riesgo', lab: 'Hemograma', tip: 'Segundo control prenatal. Evaluar hemoglobina.', color: 'bg-peach-100 border-peach-200 text-peach-600' },
  { week: 20, title: 'Mitad del embarazo', iron: 'Ajustar según Hb', folic: 'Continuar', tip: 'Ecografía morfológica. Educación nutricional.', color: 'bg-sage-100 border-sage-200 text-sage-600' },
  { week: 24, title: '6to mes', iron: 'Continuar', folic: 'Continuar', lab: 'Hemograma + ferritina', tip: 'Tercer control prenatal. Importante monitoreo de anemia.', color: 'bg-sky-100 border-sky-200 text-sky-600' },
  { week: 28, title: '3er trimestre', iron: 'Aumentar si Hb baja', folic: 'Continuar', tip: 'Cuarto control prenatal. Mayor riesgo de anemia.', color: 'bg-blush-100 border-blush-200 text-blush-500' },
  { week: 32, title: 'Preparto temprano', iron: 'Continuar', folic: 'Continuar', lab: 'Hemograma + grupo sanguíneo', tip: 'Evaluación biofísica. Preparación para el parto.', color: 'bg-lavender-100 border-lavender-200 text-lavender-500' },
  { week: 36, title: 'Preparto', iron: 'Continuar', folic: 'Continuar', tip: 'Hemograma previo al parto. Plan de nacimiento.', color: 'bg-peach-100 border-peach-200 text-peach-600' },
  { week: 40, title: 'Término', iron: 'Continuar', folic: 'Continuar', lab: 'Hemograma final', tip: '¡Llegó el momento! Continuar hierro 3 meses postparto.', color: 'bg-sage-100 border-sage-200 text-sage-600' },
];

const VISIBLE = 4;

export default function PrenatalCalendar() {
  const [offset, setOffset] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);

  const visible = weeks.slice(offset, offset + VISIBLE);
  const canLeft = offset > 0;
  const canRight = offset + VISIBLE < weeks.length;

  return (
    <section id="calendario" className="py-20 bg-white dark:bg-warm-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-sky-100 dark:bg-sky-900/30 text-sky-500 text-xs font-semibold px-4 py-2 rounded-full mb-4">
            <Calendar size={14} />
            Calendario prenatal
          </div>
          <h2 className="section-title mb-4">Tu guía semana a semana</h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Suplementación, controles y tips importantes en cada etapa de tu embarazo.
          </p>
        </div>

        <div className="relative">
          {/* Navigation */}
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => setOffset((o) => Math.max(0, o - 1))}
              disabled={!canLeft}
              className="w-10 h-10 rounded-full border-2 border-warm-200 dark:border-warm-700 flex items-center justify-center text-warm-500 hover:border-blush-300 hover:text-blush-400 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex-1 overflow-hidden">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {visible.map((w, i) => (
                  <button
                    key={w.week}
                    onClick={() => setSelected(selected === offset + i ? null : offset + i)}
                    className={`card border-2 text-left hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ${w.color} ${
                      selected === offset + i ? 'shadow-lg -translate-y-1 scale-[1.02]' : ''
                    }`}
                  >
                    <div className="font-bold text-xs mb-1">Semana {w.week}</div>
                    <div className="font-semibold text-sm dark:text-warm-800">{w.title}</div>
                    {w.lab && (
                      <div className="mt-2 text-xs bg-white/60 rounded-full px-2 py-0.5 inline-block font-medium">
                        Lab: {w.lab}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={() => setOffset((o) => Math.min(weeks.length - VISIBLE, o + 1))}
              disabled={!canRight}
              className="w-10 h-10 rounded-full border-2 border-warm-200 dark:border-warm-700 flex items-center justify-center text-warm-500 hover:border-blush-300 hover:text-blush-400 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Detail panel */}
          {selected !== null && weeks[selected] && (
            <div className={`card border-2 ${weeks[selected].color} animate-slide-up`}>
              <h4 className="font-bold dark:text-warm-800 mb-4">Semana {weeks[selected].week} — {weeks[selected].title}</h4>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="bg-white/60 rounded-2xl p-3">
                  <p className="text-xs font-semibold text-warm-600 mb-1">Hierro</p>
                  <p className="text-sm font-bold text-warm-800">{weeks[selected].iron}</p>
                </div>
                <div className="bg-white/60 rounded-2xl p-3">
                  <p className="text-xs font-semibold text-warm-600 mb-1">Ácido Fólico</p>
                  <p className="text-sm font-bold text-warm-800">{weeks[selected].folic}</p>
                </div>
                {weeks[selected].lab && (
                  <div className="bg-white/60 rounded-2xl p-3">
                    <p className="text-xs font-semibold text-warm-600 mb-1">Laboratorio</p>
                    <p className="text-sm font-bold text-warm-800">{weeks[selected].lab}</p>
                  </div>
                )}
              </div>
              <div className="mt-4 flex items-start gap-2">
                <span className="text-lg flex-shrink-0">💡</span>
                <p className="text-sm dark:text-warm-700 text-warm-700 leading-relaxed">{weeks[selected].tip}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

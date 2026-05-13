import { useState } from 'react';
import { AlertTriangle, Eye, Zap, Wind, Brain, Heart, Thermometer, Moon } from 'lucide-react';

const symptoms = [
  { icon: Zap, title: 'Cansancio extremo', desc: 'Te sientes muy agotada aunque hayas descansado bien', level: 'común', color: 'text-peach-500 bg-peach-100' },
  { icon: Eye, title: 'Palidez', desc: 'Piel, encías o parte interna de los párpados más pálidas de lo normal', level: 'común', color: 'text-sky-500 bg-sky-100' },
  { icon: Wind, title: 'Dificultad para respirar', desc: 'Te quedas sin aliento con pequeños esfuerzos o al caminar', level: 'moderado', color: 'text-blush-500 bg-blush-100' },
  { icon: Brain, title: 'Mareos y desmayos', desc: 'Sensación de que todo da vueltas, especialmente al levantarte', level: 'moderado', color: 'text-lavender-400 bg-lavender-100' },
  { icon: Heart, title: 'Palpitaciones', desc: 'Sientes el corazón acelerado o con latidos irregulares', level: 'moderado', color: 'text-rose-500 bg-rose-100' },
  { icon: Thermometer, title: 'Manos y pies fríos', desc: 'Extremidades frías incluso en clima cálido', level: 'común', color: 'text-sky-400 bg-sky-100' },
  { icon: Moon, title: 'Dificultad para concentrarte', desc: 'Mente nublada, olvidos frecuentes, dificultad para pensar con claridad', level: 'común', color: 'text-lavender-500 bg-lavender-100' },
  { icon: AlertTriangle, title: 'Dolor de cabeza frecuente', desc: 'Cefaleas persistentes que no mejoran con descanso', level: 'alerta', color: 'text-red-500 bg-red-100' },
];

const alerts = [
  'Desmayo repentino',
  'Dolor en el pecho',
  'Dificultad grave para respirar',
  'Ritmo cardíaco muy acelerado',
  'Labios o uñas azulados',
];

const levelColors: Record<string, string> = {
  común: 'bg-sky-100 text-sky-600',
  moderado: 'bg-peach-100 text-peach-600',
  alerta: 'bg-red-100 text-red-500',
};

export default function Symptoms() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="sintomas" className="py-20 bg-blush-50/50 dark:bg-warm-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-peach-100 text-peach-500 text-xs font-semibold px-4 py-2 rounded-full mb-4">
            <AlertTriangle size={14} />
            Señales de alerta
          </div>
          <h2 className="section-title mb-4">Síntomas que debes conocer</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Reconocer los síntomas a tiempo puede marcar una gran diferencia. Haz clic en cada síntoma para aprender más.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {symptoms.map((s, i) => (
            <button
              key={i}
              onClick={() => setSelected(selected === i ? null : i)}
              className={`card text-left hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-2 ${
                selected === i ? 'border-blush-300 shadow-lg -translate-y-1' : 'border-transparent'
              }`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${s.color}`}>
                <s.icon size={20} />
              </div>
              <h4 className="font-semibold text-warm-800 dark:text-warm-100 text-sm mb-1">{s.title}</h4>
              <span className={`tag text-xs ${levelColors[s.level]}`}>{s.level}</span>
              {selected === i && (
                <p className="text-xs text-warm-500 dark:text-warm-300 mt-3 leading-relaxed animate-fade-in border-t border-warm-100 dark:border-warm-700 pt-3">
                  {s.desc}
                </p>
              )}
            </button>
          ))}
        </div>

        {/* Red flags */}
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-red-100 dark:bg-red-900/40 rounded-xl flex items-center justify-center">
              <AlertTriangle size={20} className="text-red-500" />
            </div>
            <div>
              <h3 className="font-bold text-red-700 dark:text-red-400">Señales de emergencia</h3>
              <p className="text-xs text-red-400">Busca atención médica inmediata si experimentas:</p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {alerts.map((a) => (
              <div key={a} className="flex items-center gap-2 bg-white dark:bg-warm-800 rounded-xl px-4 py-2.5">
                <div className="w-2 h-2 bg-red-400 rounded-full flex-shrink-0" />
                <span className="text-sm text-red-600 dark:text-red-400 font-medium">{a}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-red-400 mt-4 text-center">
            Llama al <strong>113</strong> (Línea de la Salud - MINSA) o acude a tu establecimiento de salud más cercano.
          </p>
        </div>
      </div>
    </section>
  );
}

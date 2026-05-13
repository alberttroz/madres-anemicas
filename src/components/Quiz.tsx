import { useState } from 'react';
import { HelpCircle, CheckCircle, XCircle, RefreshCw } from 'lucide-react';

const questions = [
  {
    q: '¿Cuál es el valor de hemoglobina que define anemia en una gestante del 1er trimestre?',
    options: ['< 12 g/dL', '< 11 g/dL', '< 10 g/dL', '< 9 g/dL'],
    correct: 1,
    explanation: 'Según la OMS, el punto de corte es < 11 g/dL para el 1er y 3er trimestre, y < 10.5 g/dL para el 2do trimestre.',
  },
  {
    q: '¿Qué vitamina mejora la absorción del hierro no hemínico?',
    options: ['Vitamina A', 'Vitamina D', 'Vitamina C', 'Vitamina B12'],
    correct: 2,
    explanation: 'La vitamina C (ácido ascórbico) convierte el hierro férrico en ferroso, forma más absorbible en el intestino. Aumenta la absorción hasta 3 veces.',
  },
  {
    q: '¿Cuál de estos alimentos tiene mayor contenido de hierro?',
    options: ['Espinaca cocida', 'Sangrecita de pollo', 'Lentejas', 'Huevo'],
    correct: 1,
    explanation: 'La sangrecita de pollo contiene ~29 mg/100g de hierro hemínico, con una biodisponibilidad del 15-35%, siendo la fuente más rica y biodisponible.',
  },
  {
    q: '¿Qué bebida NO debe tomarse junto al suplemento de hierro?',
    options: ['Jugo de naranja', 'Agua tibia', 'Té o café', 'Agua con limón'],
    correct: 2,
    explanation: 'Los taninos del té y café se unen al hierro formando complejos insolubles que reducen su absorción hasta en un 60%. Esperar al menos 1 hora.',
  },
  {
    q: '¿A partir de cuándo se debe iniciar el ácido fólico según MINSA?',
    options: ['Desde el 2do trimestre', 'Solo si hay deficiencia', 'Desde antes del embarazo', 'En el tercer trimestre'],
    correct: 2,
    explanation: 'Idealmente 3 meses antes de concebir y durante todo el primer trimestre para prevenir defectos del tubo neural del bebé.',
  },
];

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [answered, setAnswered] = useState(false);

  const handleAnswer = (idx: number) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === questions[current].correct) setScore((s) => s + 1);
  };

  const next = () => {
    if (current + 1 < questions.length) {
      setCurrent((c) => c + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      setDone(true);
    }
  };

  const reset = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setDone(false);
    setAnswered(false);
  };

  const q = questions[current];
  const percentage = Math.round((score / questions.length) * 100);

  return (
    <section id="quiz" className="py-20 bg-lavender-50/40 dark:bg-warm-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-lavender-100 text-lavender-500 text-xs font-semibold px-4 py-2 rounded-full mb-4">
            <HelpCircle size={14} />
            Mini cuestionario
          </div>
          <h2 className="section-title mb-4">Pon a prueba tu conocimiento</h2>
          <p className="section-subtitle">5 preguntas sobre anemia gestacional. ¿Cuánto sabes?</p>
        </div>

        {!done ? (
          <div className="card border border-lavender-200 dark:border-warm-700">
            {/* Progress */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs text-warm-400">Pregunta {current + 1} de {questions.length}</span>
              <div className="flex gap-1.5">
                {questions.map((_, i) => (
                  <div
                    key={i}
                    className={`w-7 h-1.5 rounded-full transition-all ${
                      i < current ? 'bg-blush-400' : i === current ? 'bg-blush-300' : 'bg-warm-200 dark:bg-warm-700'
                    }`}
                  />
                ))}
              </div>
            </div>

            <h3 className="font-bold text-warm-800 dark:text-warm-100 text-lg mb-6 leading-relaxed">{q.q}</h3>

            <div className="space-y-3 mb-6">
              {q.options.map((opt, i) => {
                let style = 'border-warm-200 dark:border-warm-700 hover:border-blush-300 hover:bg-blush-50 dark:hover:bg-blush-900/10';
                if (answered) {
                  if (i === q.correct) style = 'border-sage-400 bg-sage-50 dark:bg-sage-900/20';
                  else if (i === selected && i !== q.correct) style = 'border-red-300 bg-red-50 dark:bg-red-900/20';
                  else style = 'border-warm-200 dark:border-warm-700 opacity-60';
                }
                return (
                  <button
                    key={i}
                    onClick={() => handleAnswer(i)}
                    disabled={answered}
                    className={`w-full text-left px-4 py-3.5 rounded-2xl border-2 text-sm font-medium text-warm-700 dark:text-warm-200 transition-all flex items-center gap-3 ${style}`}
                  >
                    {answered && i === q.correct && <CheckCircle size={16} className="text-sage-500 flex-shrink-0" />}
                    {answered && i === selected && i !== q.correct && <XCircle size={16} className="text-red-400 flex-shrink-0" />}
                    {(!answered || (i !== q.correct && i !== selected)) && (
                      <span className="w-4 h-4 rounded-full border-2 border-warm-300 flex-shrink-0" />
                    )}
                    {opt}
                  </button>
                );
              })}
            </div>

            {answered && (
              <div className={`rounded-2xl p-4 mb-6 animate-fade-in ${selected === q.correct ? 'bg-sage-50 dark:bg-sage-900/20 border border-sage-200' : 'bg-red-50 dark:bg-red-900/20 border border-red-200'}`}>
                <p className={`text-sm leading-relaxed ${selected === q.correct ? 'text-sage-700 dark:text-sage-300' : 'text-red-600 dark:text-red-400'}`}>
                  <strong>{selected === q.correct ? '¡Correcto!' : 'Respuesta incorrecta.'}</strong> {q.explanation}
                </p>
              </div>
            )}

            {answered && (
              <button onClick={next} className="btn-primary w-full">
                {current + 1 < questions.length ? 'Siguiente pregunta' : 'Ver resultados'}
              </button>
            )}
          </div>
        ) : (
          <div className="card border border-blush-200 dark:border-warm-700 text-center animate-slide-up">
            <div className="text-6xl mb-4">{percentage >= 80 ? '🎉' : percentage >= 60 ? '👏' : '📚'}</div>
            <h3 className="text-2xl font-bold text-warm-800 dark:text-warm-100 mb-2">
              {score} de {questions.length} correctas
            </h3>
            <div className="w-full bg-warm-200 dark:bg-warm-700 rounded-full h-3 mb-3">
              <div
                className="h-3 rounded-full bg-blush-400 transition-all duration-1000"
                style={{ width: `${percentage}%` }}
              />
            </div>
            <p className="text-warm-500 dark:text-warm-300 text-sm mb-6">
              {percentage >= 80
                ? '¡Excelente! Tienes muy buen conocimiento sobre anemia gestacional.'
                : percentage >= 60
                ? '¡Bien! Puedes repasar algunas secciones para reforzar lo aprendido.'
                : 'Te recomendamos explorar las secciones informativas para aprender más.'}
            </p>
            <button onClick={reset} className="btn-primary inline-flex items-center gap-2">
              <RefreshCw size={16} />
              Intentar de nuevo
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

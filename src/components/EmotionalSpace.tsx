import { useState } from 'react';
import { Heart, MessageCircle, Star } from 'lucide-react';

const affirmations = [
  'Eres una guerrera. Cada día que cuidas tu salud es un acto de amor.',
  'Tu cuerpo hace algo increíble: crear vida. Mereces toda la ayuda del mundo.',
  'Pedir apoyo no es debilidad, es sabiduría de mamá.',
  'Estás haciendo lo mejor que puedes, y eso es más que suficiente.',
  'Tu bebé ya te ama. Y tú ya eres su mundo entero.',
  'Cada suplemento que tomas es un abrazo que le das desde adentro.',
];

const testimonials = [
  {
    name: 'María, 28 años',
    city: 'Cusco',
    text: 'Me enteré de mi anemia en el 5to mes. Seguí el tratamiento con hierro y mis últimos análisis salieron normales. ¡Mi bebé nació sano y yo estuve bien!',
    avatar: 'https://images.pexels.com/photos/3781543/pexels-photo-3781543.jpeg?auto=compress&cs=tinysrgb&w=100',
    stars: 5,
  },
  {
    name: 'Rosa, 32 años',
    city: 'Lima',
    text: 'Al principio me asusté mucho. Esta página me ayudó a entender que con alimentación y suplementos se puede controlar. Ahora comparto esta info con mis vecinas.',
    avatar: 'https://images.pexels.com/photos/3776932/pexels-photo-3776932.jpeg?auto=compress&cs=tinysrgb&w=100',
    stars: 5,
  },
  {
    name: 'Carmen, 24 años',
    city: 'Arequipa',
    text: 'Soy primeriza y no sabía nada de anemia. Los síntomas que describían aquí me hicieron ir al médico. Me diagnosticaron a tiempo y mi embarazo fue muy bien.',
    avatar: 'https://images.pexels.com/photos/3762855/pexels-photo-3762855.jpeg?auto=compress&cs=tinysrgb&w=100',
    stars: 5,
  },
];

const moodOptions = [
  { emoji: '😊', label: 'Bien', color: 'bg-sage-100 text-sage-600 border-sage-200' },
  { emoji: '😐', label: 'Regular', color: 'bg-peach-100 text-peach-600 border-peach-200' },
  { emoji: '😟', label: 'Triste', color: 'bg-sky-100 text-sky-600 border-sky-200' },
  { emoji: '😰', label: 'Ansiosa', color: 'bg-lavender-100 text-lavender-500 border-lavender-200' },
  { emoji: '😴', label: 'Cansada', color: 'bg-warm-100 text-warm-500 border-warm-200' },
];

const moodResponses: Record<string, string> = {
  Bien: '¡Qué alegría! Sigue así, cada día cuenta. Recuerda tomar tu suplemento y disfrutar este momento especial.',
  Regular: 'Es completamente normal tener días así. Descansa, come algo rico y sabe que cada día trae algo nuevo.',
  Triste: 'Tus sentimientos son válidos. El embarazo trae muchas emociones. Habla con alguien de confianza y no dudes en buscar apoyo profesional si lo necesitas.',
  Ansiosa: 'Respira profundo. El estrés es normal, pero no tienes que cargarlo sola. Practica respiración profunda y habla con tu médico si la ansiedad es frecuente.',
  Cansada: 'El cansancio en el embarazo es muy real. Descansa cuando puedas, sin culpa. Si el cansancio es extremo, coméntalo a tu médico.',
};

export default function EmotionalSpace() {
  const [affirmIdx, setAffirmIdx] = useState(0);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  const nextAffirmation = () => setAffirmIdx((i) => (i + 1) % affirmations.length);

  return (
    <section id="para-ti" className="py-20" style={{ background: 'linear-gradient(135deg, #fdf2f8 0%, #faf5ff 100%)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-blush-100 text-blush-500 text-xs font-semibold px-4 py-2 rounded-full mb-4">
            <Heart size={14} fill="currentColor" />
            Espacio emocional
          </div>
          <h2 className="section-title mb-4">Para ti, mamita</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Tu bienestar emocional importa tanto como el físico. Aquí tienes un espacio de apoyo, ternura y motivación.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 mb-16">
          {/* Affirmation card */}
          <div className="card border-2 border-blush-200 bg-gradient-to-br from-white to-blush-50 dark:from-warm-800 dark:to-blush-900/10 text-center flex flex-col items-center justify-between min-h-[280px]">
            <div className="text-4xl mb-4 animate-float">💕</div>
            <p className="text-warm-700 dark:text-warm-200 text-lg leading-relaxed mb-6 italic" style={{ fontFamily: 'Playfair Display, serif' }}>
              "{affirmations[affirmIdx]}"
            </p>
            <button
              onClick={nextAffirmation}
              className="btn-primary text-sm py-2.5 px-5 flex items-center gap-2"
            >
              <Heart size={14} />
              Siguiente frase
            </button>
          </div>

          {/* Mood check */}
          <div className="card border-2 border-lavender-200 bg-gradient-to-br from-white to-lavender-50 dark:from-warm-800 dark:to-lavender-900/10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-lavender-100 rounded-xl flex items-center justify-center">
                <MessageCircle size={20} className="text-lavender-400" />
              </div>
              <h3 className="font-bold text-warm-800 dark:text-warm-100">¿Cómo te sientes hoy?</h3>
            </div>
            <div className="flex flex-wrap gap-3 mb-5">
              {moodOptions.map((m) => (
                <button
                  key={m.label}
                  onClick={() => setSelectedMood(m.label)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full border-2 text-sm font-semibold transition-all ${m.color} ${
                    selectedMood === m.label ? 'scale-110 shadow-md' : 'hover:scale-105'
                  }`}
                >
                  <span>{m.emoji}</span>
                  {m.label}
                </button>
              ))}
            </div>
            {selectedMood && (
              <div className="bg-white/70 dark:bg-warm-700/50 rounded-2xl p-4 animate-fade-in">
                <p className="text-sm text-warm-600 dark:text-warm-300 leading-relaxed">
                  {moodResponses[selectedMood]}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <h3 className="text-xl font-bold text-warm-800 dark:text-warm-100 text-center mb-8">Historias reales de mamás</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="card border border-blush-100 dark:border-warm-700 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.stars)].map((_, j) => (
                    <Star key={j} size={14} className="text-peach-400 fill-peach-400" />
                  ))}
                </div>
                <p className="text-sm text-warm-600 dark:text-warm-300 leading-relaxed mb-5 italic">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3 border-t border-warm-100 dark:border-warm-700 pt-4">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold text-warm-800 dark:text-warm-100 text-sm">{t.name}</p>
                    <p className="text-xs text-warm-400">{t.city}, Perú</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

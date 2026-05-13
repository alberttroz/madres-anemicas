import { ArrowDown, Heart, Users, TrendingUp } from 'lucide-react';

const stats = [
  { icon: TrendingUp, value: '43%', label: 'de gestantes en Perú tienen anemia', color: 'bg-blush-100 text-blush-500' },
  { icon: Users, value: '2 de 5', label: 'mujeres embarazadas afectadas', color: 'bg-sky-100 text-sky-500' },
  { icon: Heart, value: '100%', label: 'prevenible con información y cuidado', color: 'bg-sage-100 text-sage-500' },
];

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #fdf2f8 0%, #e0f2fe 50%, #faf5ff 100%)',
      }}
    >
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blush-200 rounded-full opacity-30 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-sky-200 rounded-full opacity-30 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-lavender-200 rounded-full opacity-20 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="animate-slide-up">
            <div className="inline-flex items-center gap-2 bg-blush-100 text-blush-500 text-xs font-semibold px-4 py-2 rounded-full mb-6">
              <Heart size={14} fill="currentColor" />
              Información para mamás peruanas
            </div>
            <h1
              className="text-4xl md:text-5xl xl:text-6xl font-bold text-warm-800 leading-tight mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Tu salud importa,{' '}
              <span className="text-blush-400 italic">mamita</span>
            </h1>
            <p className="text-lg text-warm-500 leading-relaxed mb-8 max-w-lg">
              La anemia en el embarazo es un reto que enfrentan muchas madres peruanas. Aquí encontrarás información clara, cálida y confiable para cuidarte a ti y a tu bebé.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#que-es" className="btn-primary inline-flex items-center gap-2">
                Aprende más
                <ArrowDown size={16} />
              </a>
              <a href="#chatbot" className="btn-secondary inline-flex items-center gap-2">
                <Heart size={16} />
                Pregúntanos
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="flex justify-center animate-fade-in">
            <div className="relative">
              <div className="absolute inset-0 bg-blush-200 rounded-full blur-2xl opacity-40 scale-110" />
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-white shadow-2xl animate-float">
                <img
                  src="https://images.pexels.com/photos/3662667/pexels-photo-3662667.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Madre embarazada sonriente"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-white shadow-lg rounded-2xl px-4 py-2 flex items-center gap-2 text-sm font-semibold text-blush-500">
                <Heart size={16} fill="currentColor" />
                ¡Tú puedes!
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white shadow-lg rounded-2xl px-4 py-2 text-sm font-semibold text-sky-500 flex items-center gap-2">
                <span className="text-lg">🩸</span>
                Prevención posible
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid sm:grid-cols-3 gap-6 animate-slide-up">
          {stats.map((s, i) => (
            <div key={i} className="card flex items-center gap-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${s.color}`}>
                <s.icon size={22} />
              </div>
              <div>
                <div className="text-2xl font-bold text-warm-800 dark:text-warm-100">{s.value}</div>
                <div className="text-sm text-warm-500 dark:text-warm-400 leading-tight">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#que-es" className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-warm-400 hover:text-blush-400 transition-colors group">
        <span className="text-xs font-medium">Descubre más</span>
        <ArrowDown size={18} className="animate-bounce group-hover:text-blush-400" />
      </a>
    </section>
  );
}

import { Heart } from 'lucide-react';

const sections = [
  {
    title: 'Información',
    links: ['¿Qué es la anemia?', 'Síntomas', 'Alimentación', 'Prevención'],
    anchors: ['#que-es', '#sintomas', '#alimentacion', '#prevencion'],
  },
  {
    title: 'Herramientas',
    links: ['Cuestionario', 'Calendario prenatal', 'Chatbot', 'Para estudiantes'],
    anchors: ['#quiz', '#calendario', '#chatbot', '#estudiantes'],
  },
  {
    title: 'Apoyo',
    links: ['Para ti, mamita', 'Testimonios', 'Contacto y ayuda', 'Emergencias'],
    anchors: ['#para-ti', '#para-ti', '#contacto', '#contacto'],
  },
];

export default function Footer() {
  return (
    <footer className="bg-warm-800 dark:bg-warm-950 text-warm-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blush-400 rounded-full flex items-center justify-center">
                <Heart size={16} className="text-white" fill="white" />
              </div>
              <span className="font-bold text-white text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>
                Mamá Saludable
              </span>
            </div>
            <p className="text-sm leading-relaxed text-warm-400">
              Información confiable sobre anemia en gestantes para madres, familias y estudiantes de salud en el Perú.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-warm-500">
              <div className="w-2 h-2 bg-sage-400 rounded-full animate-pulse" />
              Información basada en guías MINSA y OMS
            </div>
          </div>

          {/* Links */}
          {sections.map((s) => (
            <div key={s.title}>
              <h4 className="font-bold text-white text-sm mb-4">{s.title}</h4>
              <ul className="space-y-2.5">
                {s.links.map((link, i) => (
                  <li key={link}>
                    <a
                      href={s.anchors[i]}
                      className="text-sm text-warm-400 hover:text-blush-300 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="border-t border-warm-700 pt-8 mb-8">
          <div className="bg-warm-700/50 rounded-2xl p-4 text-xs text-warm-400 leading-relaxed">
            <strong className="text-warm-300">Aviso importante:</strong> La información en esta página tiene fines educativos y no reemplaza la consulta médica profesional. Si tienes dudas sobre tu salud o la de tu bebé, consulta a tu médico o acude a tu centro de salud más cercano.
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-warm-500">
          <p>© 2026 Mamá Saludable. Hecho con <Heart size={12} className="inline text-blush-400 fill-blush-400" /> para las madres peruanas.</p>
          <p>Información basada en: MINSA Perú · OMS · ENDES 2022</p>
        </div>
      </div>
    </footer>
  );
}

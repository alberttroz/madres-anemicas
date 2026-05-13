import { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, X, Bot, User } from 'lucide-react';

interface Msg {
  role: 'bot' | 'user';
  text: string;
}

const faqs: Array<{ q: string[]; a: string }> = [
  {
    q: ['anemia', 'qué es', 'que es', 'definicion', 'definición'],
    a: 'La anemia en gestantes ocurre cuando la hemoglobina cae por debajo de 11 g/dL. Durante el embarazo, tu cuerpo necesita más hierro para formar los glóbulos rojos de tu bebé y el tuyo. Es muy común en Perú pero se puede prevenir y tratar.',
  },
  {
    q: ['hierro', 'suplemento', 'sulfato', 'pastilla', 'tableta'],
    a: 'El sulfato ferroso (60 mg de hierro elemental) se toma diariamente, idealmente en ayunas o 1 hora antes de comer. Tomarlo con jugo de naranja mejora su absorción. Puede causar náuseas o heces oscuras, lo cual es normal.',
  },
  {
    q: ['fólico', 'acido folico', 'ácido fólico'],
    a: 'El ácido fólico (0.4-0.8 mg/día) debe iniciarse idealmente 3 meses antes del embarazo y continuar durante el primer trimestre. Previene defectos del tubo neural del bebé. En los centros de salud MINSA lo recibes gratuitamente.',
  },
  {
    q: ['síntomas', 'sintomas', 'señales', 'cómo sé', 'como se', 'cansancio', 'mareos'],
    a: 'Los síntomas más comunes son: cansancio extremo, palidez, mareos, dificultad para respirar, palpitaciones y dolor de cabeza. Si tienes varios de estos síntomas, visita a tu médico para un análisis de hemoglobina.',
  },
  {
    q: ['alimentos', 'comida', 'comer', 'alimentacion', 'alimentación', 'dieta'],
    a: 'Los alimentos más ricos en hierro son: sangrecita de pollo, hígado de res, carne roja, lentejas, habas, quinua y kiwicha. Combínalos con jugo de naranja o limón para aumentar la absorción. Evita el té y café con las comidas.',
  },
  {
    q: ['hemoglobina', 'análisis', 'analisis', 'examen', 'laboratorio'],
    a: 'La hemoglobina se mide con un hemograma. En gestantes el valor normal es ≥ 11 g/dL (1er y 3er trimestre) o ≥ 10.5 g/dL (2do trimestre). En zonas de altura, los valores se ajustan. Tu médico debe interpretar los resultados.',
  },
  {
    q: ['minsa', 'gratis', 'gratuito', 'centro de salud', 'posta', 'hospital'],
    a: 'El programa de suplementación de MINSA Perú ofrece hierro y ácido fólico de forma gratuita durante el embarazo. Acude a tu centro de salud más cercano con tu carnet de atención prenatal.',
  },
  {
    q: ['prevención', 'prevencion', 'evitar', 'prevenir'],
    a: 'Para prevenir la anemia: toma tus suplementos de hierro y ácido fólico diariamente, come alimentos ricos en hierro, acompaña con vitamina C, evita el té/café con las comidas, duerme bien y acude a tus controles prenatales.',
  },
  {
    q: ['bebe', 'bebé', 'feto', 'niño', 'hijo'],
    a: 'La anemia puede afectar al bebé causando bajo peso al nacer, parto prematuro o bajo desarrollo. Por eso es tan importante tratar la anemia a tiempo. Con el tratamiento adecuado, tu bebé puede nacer completamente sano.',
  },
  {
    q: ['hola', 'buenas', 'buenos', 'hi', 'hello'],
    a: '¡Hola! Soy tu asistente virtual de Mamá Saludable. Puedo ayudarte con preguntas sobre anemia gestacional, suplementación, alimentación y más. ¿En qué te puedo ayudar hoy?',
  },
  {
    q: ['gracias', 'thank'],
    a: '¡De nada! Recuerda que cuidarte es la mejor manera de cuidar a tu bebé. Si tienes más preguntas, aquí estoy. Mucho ánimo, mamita.',
  },
];

function getBotResponse(text: string): string {
  const lower = text.toLowerCase();
  for (const faq of faqs) {
    if (faq.q.some((kw) => lower.includes(kw))) return faq.a;
  }
  return 'Gracias por tu pregunta. Te recomiendo consultar las secciones de nuestra página para más información detallada, o acudir a tu médico o centro de salud más cercano. Si es una emergencia, llama al 113 (Línea de Salud MINSA).';
}

const suggestions = ['¿Qué es la anemia?', '¿Cómo tomo el hierro?', '¿Qué puedo comer?', '¿Cuándo ir al médico?'];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { role: 'bot', text: '¡Hola! Soy tu asistente de salud materna. Puedo responder preguntas frecuentes sobre anemia gestacional. ¿En qué te puedo ayudar?' },
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const send = (text?: string) => {
    const msg = text || input.trim();
    if (!msg) return;
    setMessages((m) => [...m, { role: 'user', text: msg }]);
    setInput('');
    setTimeout(() => {
      setMessages((m) => [...m, { role: 'bot', text: getBotResponse(msg) }]);
    }, 600);
  };

  return (
    <>
      {/* Floating button */}
      <button
        id="chatbot"
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-blush-400 text-white rounded-full shadow-xl flex items-center justify-center hover:bg-blush-500 hover:scale-110 transition-all duration-300"
        aria-label="Abrir chatbot"
      >
        <MessageCircle size={24} />
      </button>

      {/* Chat window */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 bg-white dark:bg-warm-800 rounded-3xl shadow-2xl border border-warm-100 dark:border-warm-700 flex flex-col animate-slide-up overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blush-400 to-blush-500 text-white px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Bot size={18} />
              </div>
              <div>
                <p className="font-bold text-sm">Asistente Mamá Saludable</p>
                <p className="text-xs text-blush-100">Siempre aquí para ti</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="hover:bg-white/20 rounded-full p-1 transition-colors">
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-72">
            {messages.map((m, i) => (
              <div key={i} className={`flex items-end gap-2 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${m.role === 'bot' ? 'bg-blush-100' : 'bg-sky-100'}`}>
                  {m.role === 'bot' ? <Bot size={12} className="text-blush-400" /> : <User size={12} className="text-sky-500" />}
                </div>
                <div
                  className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    m.role === 'bot'
                      ? 'bg-warm-100 dark:bg-warm-700 text-warm-700 dark:text-warm-200 rounded-bl-sm'
                      : 'bg-blush-400 text-white rounded-br-sm'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Suggestions */}
          <div className="px-4 py-2 flex gap-2 overflow-x-auto scrollbar-hide">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="flex-shrink-0 text-xs bg-blush-50 dark:bg-warm-700 text-blush-500 dark:text-blush-300 px-3 py-1.5 rounded-full hover:bg-blush-100 transition-colors border border-blush-200 dark:border-warm-600"
              >
                {s}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="px-4 pb-4 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              placeholder="Escribe tu pregunta..."
              className="flex-1 bg-warm-100 dark:bg-warm-700 text-warm-800 dark:text-warm-100 px-4 py-2.5 rounded-full text-sm outline-none focus:ring-2 focus:ring-blush-300 placeholder:text-warm-400"
            />
            <button
              onClick={() => send()}
              className="w-10 h-10 bg-blush-400 text-white rounded-full flex items-center justify-center hover:bg-blush-500 transition-colors flex-shrink-0"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

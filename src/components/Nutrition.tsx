import { useState } from 'react';
import { Apple, ChefHat, Info } from 'lucide-react';

const foods = [
  {
    category: 'Carnes y vísceras',
    icon: '🥩',
    color: 'bg-red-100 border-red-200',
    items: [
      { name: 'Sangrecita de pollo', iron: '29 mg/100g', tip: 'La fuente más rica de hierro hemínico' },
      { name: 'Hígado de res', iron: '6.5 mg/100g', tip: 'Rica en hierro y vitamina B12' },
      { name: 'Carne de res', iron: '2.6 mg/100g', tip: 'El hierro hemínico se absorbe 2–3 veces mejor' },
      { name: 'Pollo (muslo)', iron: '1.5 mg/100g', tip: 'Buena opción económica y accesible' },
    ],
  },
  {
    category: 'Legumbres',
    icon: '🫘',
    color: 'bg-sage-100 border-sage-200',
    items: [
      { name: 'Lentejas', iron: '7.1 mg/100g', tip: 'Combinar con vitamina C mejora absorción' },
      { name: 'Frijoles negros', iron: '5.0 mg/100g', tip: 'Excelente fuente vegetal de hierro' },
      { name: 'Habas', iron: '6.7 mg/100g', tip: 'Muy consumida en la sierra peruana' },
      { name: 'Pallares', iron: '3.5 mg/100g', tip: 'Versátil y nutritiva' },
    ],
  },
  {
    category: 'Verduras',
    icon: '🥦',
    color: 'bg-green-100 border-green-200',
    items: [
      { name: 'Espinaca', iron: '2.7 mg/100g', tip: 'Consumir cocida para mejor absorción' },
      { name: 'Betarraga', iron: '0.8 mg/100g', tip: 'Además mejora circulación sanguínea' },
      { name: 'Brócoli', iron: '0.7 mg/100g', tip: 'Aporta también vitamina C' },
      { name: 'Acelga', iron: '1.8 mg/100g', tip: 'De fácil preparación y económica' },
    ],
  },
  {
    category: 'Cereales y otros',
    icon: '🌾',
    color: 'bg-peach-100 border-peach-200',
    items: [
      { name: 'Quinua', iron: '7.0 mg/100g', tip: 'Superalimento peruano, alto valor nutritivo' },
      { name: 'Kiwicha', iron: '7.6 mg/100g', tip: 'Cereal andino con hierro vegetal' },
      { name: 'Avena', iron: '4.7 mg/100g', tip: 'Práctica para el desayuno' },
      { name: 'Tofu', iron: '5.4 mg/100g', tip: 'Buena opción vegetariana' },
    ],
  },
];

const recipes = [
  {
    name: 'Quinua con espinaca y pollo',
    time: '25 min',
    iron: 'Alto en hierro',
    img: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
    ingredients: ['1 taza de quinua', '200g de pechuga de pollo', '1 taza de espinaca', '1 limón', 'Sal, comino y ajo'],
    steps: 'Cocina la quinua, saltea el pollo con ajo y comino, agrega la espinaca y mezcla todo. Sirve con jugo de limón para aumentar absorción de hierro.',
  },
  {
    name: 'Sopa de lentejas con sangrecita',
    time: '40 min',
    iron: 'Muy alto en hierro',
    img: 'https://images.pexels.com/photos/539451/pexels-photo-539451.jpeg?auto=compress&cs=tinysrgb&w=400',
    ingredients: ['1 taza de lentejas', '100g de sangrecita', '1 zanahoria', 'Cebolla, ajo, tomate', 'Perejil fresco'],
    steps: 'Remoja las lentejas 1 hora. Fríe cebolla, ajo y tomate. Añade las lentejas con agua, zanahoria y sangrecita. Cocina 25 min. Agrega perejil al servir.',
  },
  {
    name: 'Batido de betarraga con naranja',
    time: '5 min',
    iron: 'Moderado en hierro',
    img: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=400',
    ingredients: ['1 betarraga mediana', '1 naranja', '1/2 manzana', 'Agua o leche', 'Miel al gusto'],
    steps: 'Lavar y pelar la betarraga. Licuar con el jugo de naranja, manzana y agua. La vitamina C de la naranja potencia la absorción del hierro.',
  },
];

export default function Nutrition() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [activeRecipe, setActiveRecipe] = useState<number | null>(null);

  return (
    <section id="alimentacion" className="py-20 bg-white dark:bg-warm-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-sage-100 text-sage-500 text-xs font-semibold px-4 py-2 rounded-full mb-4">
            <Apple size={14} />
            Nutrición saludable
          </div>
          <h2 className="section-title mb-4">Alimentos ricos en hierro</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Una alimentación variada y rica en hierro es tu mejor aliada. Conoce qué comer y cómo prepararlo.
          </p>
        </div>

        {/* Food Categories */}
        <div className="flex gap-3 overflow-x-auto pb-4 mb-8 scrollbar-hide">
          {foods.map((f, i) => (
            <button
              key={i}
              onClick={() => setActiveCategory(i)}
              className={`flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                activeCategory === i
                  ? 'bg-blush-400 text-white shadow-md'
                  : 'bg-warm-100 dark:bg-warm-800 text-warm-600 dark:text-warm-300 hover:bg-blush-100'
              }`}
            >
              <span>{f.icon}</span>
              {f.category}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16 animate-fade-in">
          {foods[activeCategory].items.map((item, i) => (
            <div
              key={i}
              className={`card border-2 ${foods[activeCategory].color} hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}
            >
              <div className="text-2xl mb-2">{foods[activeCategory].icon}</div>
              <h4 className="font-bold text-warm-800 dark:text-warm-100 text-sm mb-1">{item.name}</h4>
              <div className="inline-flex items-center gap-1 bg-white/70 dark:bg-warm-700/70 text-warm-600 dark:text-warm-300 text-xs font-mono px-2 py-0.5 rounded-full mb-2">
                Hierro: {item.iron}
              </div>
              <div className="flex items-start gap-1.5">
                <Info size={12} className="text-warm-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-warm-500 dark:text-warm-400">{item.tip}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tip banner */}
        <div className="bg-gradient-to-r from-sage-100 to-sky-100 dark:from-warm-800 dark:to-warm-800 rounded-3xl p-6 mb-16 border border-sage-200 dark:border-warm-700">
          <div className="flex items-start gap-4">
            <div className="text-3xl">💡</div>
            <div>
              <h4 className="font-bold text-warm-800 dark:text-warm-100 mb-2">Truco para absorber más hierro</h4>
              <p className="text-sm text-warm-600 dark:text-warm-300 leading-relaxed">
                Combina alimentos ricos en hierro con <strong>vitamina C</strong> (naranja, limón, kiwi, pimiento). Evita el <strong>té y café</strong> con las comidas — reducen la absorción hasta un 60%. El jugo de naranja con el almuerzo puede triplicar la absorción de hierro vegetal.
              </p>
            </div>
          </div>
        </div>

        {/* Recipes */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-peach-100 rounded-xl flex items-center justify-center">
              <ChefHat size={20} className="text-peach-500" />
            </div>
            <h3 className="text-xl font-bold text-warm-800 dark:text-warm-100">Recetas nutritivas</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {recipes.map((r, i) => (
              <div
                key={i}
                className="card overflow-hidden p-0 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
                onClick={() => setActiveRecipe(activeRecipe === i ? null : i)}
              >
                <div className="relative h-40 overflow-hidden">
                  <img src={r.img} alt={r.name} className="w-full h-full object-cover" />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-xs font-semibold px-2 py-1 rounded-full text-sage-600">
                    {r.iron}
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-warm-800 dark:text-warm-100 text-sm">{r.name}</h4>
                    <span className="text-xs text-warm-400">{r.time}</span>
                  </div>
                  {activeRecipe === i && (
                    <div className="animate-fade-in">
                      <div className="mb-3">
                        <p className="text-xs font-semibold text-warm-600 dark:text-warm-300 mb-2">Ingredientes:</p>
                        <ul className="space-y-1">
                          {r.ingredients.map((ing) => (
                            <li key={ing} className="text-xs text-warm-500 dark:text-warm-400 flex items-center gap-1.5">
                              <div className="w-1 h-1 bg-blush-400 rounded-full" />
                              {ing}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <p className="text-xs text-warm-500 dark:text-warm-400 leading-relaxed border-t border-warm-100 dark:border-warm-700 pt-3">{r.steps}</p>
                    </div>
                  )}
                  {activeRecipe !== i && (
                    <p className="text-xs text-blush-400 font-medium">Toca para ver la receta</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

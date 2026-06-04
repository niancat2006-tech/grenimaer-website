import { ImageWithFallback } from './figma/ImageWithFallback';
import { Award, Heart, Leaf } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-20 bg-[#3d4f3a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          {/* Image */}
          <div className="order-2 md:order-1">
            <div className="aspect-[4/5] overflow-hidden bg-zinc-900 border-2 border-red-600">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1543331904-0369ab9e25f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWF0aGVyJTIwY3JhZnRzbWFuc2hpcHxlbnwxfHx8fDE3NjUzOTY4ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Мастерство Гренимаер"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="order-1 md:order-2 space-y-6">
            <div>
              <h2 className="mb-4 text-white">Созданы с любовью</h2>
            </div>
            
            <div className="space-y-4 text-gray-300">
              <p>
                Бренд ГРенимаер вдохновлён лучшими итальянскими технологиями и сдержанным, но вызывающим стилем. Мы сочетаем технологичность материалов, необдуманные, но успешные эксперименты с ними, а также удобство, без вреда для внешнего вида. Наша одежда и сумки, благодаря методам пошива и инновационным технологиям не боятся дождя, огня, походов в горы и простых прогулок по городу. Наша цель — это распространять имя России за её пределами, объединять людей любых взглядов и стилей, за счёт вдохновения нашей историей, её ключевыми лицами и отображение этого оммажем на наших изделиях.
              </p>
            </div>
          </div>
        </div>

        {/* Values section removed */}
      </div>
    </section>
  );
}
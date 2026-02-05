import { Quotes, Star } from "@phosphor-icons/react/dist/ssr";

interface TestimonialProps {
  quote: string;
  name: string;
  title: string;
}

export function TestimonialCard({ quote, name, title }: TestimonialProps) {
  return (
    <div className="border border-grid/20 bg-white p-6 sm:p-8 max-w-md">
      {/* Top: quote icon + stars */}
      <div className="flex items-center justify-between mb-6">
        <Quotes size={20} weight="bold" className="text-forest" />
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={10} weight="fill" className="text-forest" />
          ))}
        </div>
      </div>

      {/* Body */}
      <p className="font-mono text-[12px] leading-[1.6] text-grid">
        {quote}
      </p>

      {/* Bottom: avatar + name */}
      <div className="mt-6 pt-4 border-t border-grid/20 flex items-center gap-3">
        <div className="w-8 h-8 bg-forest/10 flex items-center justify-center shrink-0">
          <span className="font-mono text-[10px] text-forest font-bold">
            {name.charAt(0)}
          </span>
        </div>
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-forest block">
            {name}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-grid/60">
            {title}
          </span>
        </div>
      </div>
    </div>
  );
}

import type { Language } from '../config/agency';

interface HeaderProps {
  lang: Language;
  onBookClick: () => void;
}

export function Header({ lang, onBookClick }: HeaderProps) {
  const isAr = lang === 'ar';

  return (
    <header className="sticky top-0 z-40 border-b border-[#D4AF6A]/15 bg-[#0C0F14]/92 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-16 lg:px-8">
        <a
          href="#accueil"
          dir="ltr"
          className="font-display text-xl font-bold tracking-[0.14em] text-[#D4AF6A] transition-colors hover:text-[#E4C484] whitespace-nowrap shrink-0 sm:text-2xl"
        >
          OUSSA CAR
        </a>

        <nav
          aria-label={isAr ? 'التنقل الرئيسي' : 'Navigation principale'}
          className="hidden items-center gap-7 text-sm font-medium text-[#E8E4DC]/85 md:flex"
        >
          <a
            href="#flotte"
            className="underline-offset-8 transition-colors hover:text-[#D4AF6A] hover:underline whitespace-nowrap shrink-0"
          >
            {isAr ? 'أسطولنا' : 'Flotte'}
          </a>
          <a
            href="#tarifs"
            className="underline-offset-8 transition-colors hover:text-[#D4AF6A] hover:underline whitespace-nowrap shrink-0"
          >
            {isAr ? 'الأسعار' : 'Tarifs'}
          </a>
          <a
            href="#whatsapp"
            className="underline-offset-8 transition-colors hover:text-[#D4AF6A] hover:underline whitespace-nowrap shrink-0"
          >
            {isAr ? 'حجز واتساب' : 'WhatsApp'}
          </a>
          <a
            href="#services"
            className="underline-offset-8 transition-colors hover:text-[#D4AF6A] hover:underline whitespace-nowrap shrink-0"
          >
            {isAr ? 'خدماتنا' : 'Services'}
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="rounded-lg bg-[#D4AF6A] px-4 py-2 text-xs font-semibold text-[#0C0F14] transition-colors hover:bg-[#E4C484] whitespace-nowrap shrink-0 cursor-pointer sm:px-5 sm:text-sm"
          >
            {isAr ? 'احجز الآن' : 'Réserver'}
          </button>
        </div>
      </div>
    </header>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'sydu-scents');

  return (
    <footer className="bg-burgundy-600 text-ivory-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-xl font-semibold text-ivory-100 mb-3">SYDU SCENTS</h3>
            <p className="font-sans text-sm text-ivory-200/70 leading-relaxed">
              Curated luxury fragrances for the discerning soul. Each bottle tells a story.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-sans text-xs uppercase tracking-widest font-semibold text-roseGold-300 mb-4">
              Explore
            </h4>
            <ul className="flex flex-col gap-2">
              {['Home', 'Shop', 'Collections'].map((item) => (
                <li key={item}>
                  <a
                    href={item === 'Home' ? '/' : item === 'Shop' ? '/catalog' : '/catalog'}
                    className="font-sans text-sm text-ivory-200/70 hover:text-ivory-100 transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-sans text-xs uppercase tracking-widest font-semibold text-roseGold-300 mb-4">
              Information
            </h4>
            <ul className="flex flex-col gap-2">
              {['About Us', 'Shipping Policy', 'Returns', 'Contact'].map((item) => (
                <li key={item}>
                  <span className="font-sans text-sm text-ivory-200/70">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-ivory-100/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-sans text-xs text-ivory-200/50">
            © {year} SYDU SCENTS. All rights reserved.
          </p>
          <p className="font-sans text-xs text-ivory-200/50">
            Built with{' '}
            <span className="text-roseGold-300">♥</span>{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-roseGold-300 hover:text-roseGold-200 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

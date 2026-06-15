const linkGroups = [
  {
    title: 'About',
    links: [
      { label: 'About Us', href: 'https://nomnum.com/Home/About' },
      { label: 'Delivery', href: 'https://nomnum.com/Home/DeliveryCharge' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'How to Order', href: 'https://nomnum.com/Home/HowToOrder' },
      { label: 'FAQs', href: 'https://nomnum.com/Home/Faqs' },
      { label: 'Contact', href: 'https://nomnum.com/Home/Contact' },
    ],
  },
];

const socials = [
  { label: 'Facebook', href: 'https://www.facebook.com/nomnum', initial: 'f' },
  { label: 'Twitter', href: 'https://twitter.com/nomnum', initial: 'X' },
];

const legalLinks = [
  { label: 'Terms of Use', href: 'https://nomnom.com/Home/TermsOfUse' },
  { label: 'Privacy Policy', href: 'https://nomnom.com/Home/PrivacyPolicy' },
];

const Footer = () => {
  const linkClass = 'text-sm text-[#746963] transition-colors duration-200 hover:text-[#a85643]';

  return (
    <footer className="relative mt-16 overflow-hidden border-t border-[#f1ddd7] bg-[linear-gradient(180deg,#fffdf8_0%,#fff1ec_52%,#eef6ff_100%)] px-4 py-12 text-[#3f342f] sm:px-6 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 grid gap-6 rounded-lg border border-white/80 bg-white/65 p-6 shadow-[0_24px_70px_rgba(169,111,86,0.12)] backdrop-blur md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div>
            <h2 className="text-3xl font-bold">NomNom</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#746963]">
              Fresh meals, warm service, and quick delivery across your favorite local restaurants.
            </p>
          </div>
          <a
            href="https://nomnum.com/Home/Contact"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex justify-center rounded-full bg-[#e9866a] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#f1b9aa]/40 transition hover:-translate-y-0.5 hover:bg-[#d97358]"
          >
            Contact Support
          </a>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr]">
          {linkGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#a85643]">{group.title}</h3>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Static contact details are grouped here so API-backed values can replace them later. */}
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#a85643]">Contact</h3>
            <div className="space-y-2 text-sm text-[#746963]">
              <p>07:00 AM - 12:00 AM (NST)</p>
              <p>97491930914</p>
              <p>94729492315</p>
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#a85643]">Follow</h3>
            <div className="flex gap-2">
              {socials.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#f1c9bd] bg-white/75 text-sm font-bold text-[#a85643] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#e9866a] hover:text-white"
                >
                  {social.initial}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#f1ddd7] pt-6">
          <div className="mb-3 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-3">
            {legalLinks.map((link, index) => (
              <span key={link.href} className="flex items-center gap-3">
                {index > 0 ? <span className="hidden text-xs text-[#c7aaa0] sm:inline">|</span> : null}
                <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {link.label}
                </a>
              </span>
            ))}
          </div>

          <p className="text-center text-xs text-[#8f817b]">
            © 2026 NomNom Pvt. Ltd. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

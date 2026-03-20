import Image from "next/image";
import Link from "next/link";
import Navbar from "./components/Navbar";

/* ──────────────────────────────────────────
   DATA
   ────────────────────────────────────────── */

const services = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Rééducation post-opératoire",
    description:
      "Accompagnement personnalisé après une intervention chirurgicale pour retrouver mobilité et force dans les meilleures conditions.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Kinésithérapie du sport",
    description:
      "Prise en charge des blessures sportives et optimisation des performances. Protocoles adaptés à chaque discipline.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: "Rééducation neurologique",
    description:
      "Rééducation spécialisée suite à un AVC, une sclérose en plaques ou d'autres pathologies neurologiques pour améliorer la qualité de vie.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
      </svg>
    ),
    title: "Mal de dos & posture",
    description:
      "Traitement des lombalgies, cervicalgies et corrections posturales. Prévention des rechutes grâce à des exercices adaptés.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    title: "Rééducation respiratoire",
    description:
      "Techniques de désencombrement bronchique et renforcement des muscles respiratoires pour les patients asthmatiques, BPCO ou post-Covid.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" />
      </svg>
    ),
    title: "Drainage lymphatique",
    description:
      "Massage doux favorisant la circulation lymphatique, indiqué pour les œdèmes, les jambes lourdes et le post-opératoire.",
  },
];

const team = [
  {
    name: "Marie Leconte",
    role: "Kinésithérapeute – Rééducation neurologique & post-op",
    photo:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&h=400&q=80",
    desc: "Diplômée de l'IFMK de Montpellier, Marie se spécialise dans la rééducation neurologique et l'accompagnement post-chirurgical depuis plus de 10 ans.",
  },
  {
    name: "Thomas Bernard",
    role: "Kinésithérapeute – Sport & traumatologie",
    photo:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&h=400&q=80",
    desc: "Ancien kiné d'équipe professionnelle, Thomas apporte son expertise du sport de haut niveau à la prise en charge de tous les patients sportifs.",
  },
  {
    name: "Sophie Mariani",
    role: "Kinésithérapeute – Respiratoire & drainage",
    photo:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=400&h=400&q=80",
    desc: "Spécialisée en kinésithérapie respiratoire et drainage lymphatique, Sophie assure une prise en charge globale avec une approche bienveillante.",
  },
];

const horaires = [
  { jour: "Lundi – Vendredi", heures: "8h00 – 19h00" },
  { jour: "Samedi", heures: "8h00 – 13h00" },
  { jour: "Dimanche", heures: "Fermé" },
];

/* ──────────────────────────────────────────
   PAGE
   ────────────────────────────────────────── */

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        {/* ── HERO ── */}
        <section id="accueil" className="relative h-screen min-h-[600px]">
          <Image
            src="/hero-kine.png"
            alt="Cabinet de kinésithérapie moderne"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-slate-900/65" />
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
            <h1 className="font-jakarta font-bold text-white text-4xl sm:text-6xl lg:text-7xl mb-4 leading-tight">
              Cabinet Kiné<br />
              <span className="text-sky-400">Antigone</span>
            </h1>
            <p className="text-slate-200 text-lg sm:text-2xl mb-10 max-w-xl">
              Votre rééducation, notre priorité
            </p>
            <Link
              href="#rendez-vous"
              className="bg-sky-500 hover:bg-sky-400 text-white font-semibold px-8 py-4 rounded-full text-lg transition-colors shadow-lg shadow-sky-500/30"
            >
              Prendre rendez-vous
            </Link>
          </div>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </section>

        {/* ── SERVICES ── */}
        <section id="services" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sky-500 font-semibold text-sm uppercase tracking-widest">
                Ce que nous proposons
              </span>
              <h2 className="font-jakarta font-bold text-slate-800 text-3xl sm:text-4xl mt-2">
                Nos soins & spécialités
              </h2>
              <p className="text-slate-500 mt-4 max-w-xl mx-auto">
                Une équipe pluridisciplinaire pour prendre en charge l'ensemble
                de vos besoins en kinésithérapie.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((s) => (
                <div
                  key={s.title}
                  className="group bg-white border border-slate-100 rounded-2xl p-7 hover:border-sky-200 hover:shadow-lg hover:shadow-sky-50 transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-sky-50 text-sky-500 rounded-xl flex items-center justify-center mb-5 group-hover:bg-sky-500 group-hover:text-white transition-colors duration-300">
                    {s.icon}
                  </div>
                  <h3 className="font-jakarta font-bold text-slate-800 text-lg mb-2">
                    {s.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {s.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── ÉQUIPE ── */}
        <section id="equipe" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sky-500 font-semibold text-sm uppercase tracking-widest">
                Votre équipe soignante
              </span>
              <h2 className="font-jakarta font-bold text-slate-800 text-3xl sm:text-4xl mt-2">
                Des professionnels à votre écoute
              </h2>
              <p className="text-slate-500 mt-4 max-w-xl mx-auto">
                Nos kinésithérapeutes diplômés d'État vous accompagnent avec
                bienveillance et expertise.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((member) => (
                <div
                  key={member.name}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="relative h-64 bg-slate-100">
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-jakarta font-bold text-slate-800 text-xl mb-1">
                      {member.name}
                    </h3>
                    <p className="text-sky-500 text-sm font-medium mb-3">
                      {member.role}
                    </p>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {member.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PRISE DE RDV ── */}
        <section id="rendez-vous" className="py-24 bg-white">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {/* Logo Doctolib stylisé */}
            <div className="flex items-center justify-center gap-2 mb-8">
              <svg viewBox="0 0 32 32" className="h-8 w-8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="32" height="32" rx="8" fill="#3B966E" />
                <path d="M8 16a8 8 0 1 1 16 0 8 8 0 0 1-16 0Z" fill="white" fillOpacity=".15" />
                <path d="M11 16.5l3.5 3.5 6.5-7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="font-jakarta font-bold text-2xl" style={{ color: "#3B966E" }}>
                doctolib
              </span>
            </div>

            <h2 className="font-jakarta font-bold text-slate-800 text-3xl sm:text-4xl mb-3">
              Réservez votre séance en ligne
            </h2>
            <p className="text-slate-500 text-lg mb-10">
              Disponible 24h/24, 7j/7 — Confirmation immédiate
            </p>

            {/* Bouton Doctolib */}
            <a
              href="https://www.doctolib.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 w-full sm:w-auto px-10 py-5 rounded-2xl text-white font-bold text-lg transition-all hover:opacity-90 hover:shadow-xl shadow-lg"
              style={{ backgroundColor: "#3B966E" }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Prendre rendez-vous sur Doctolib
            </a>

            {/* Téléphone */}
            <p className="mt-6 text-slate-500">
              Ou appelez-nous au{" "}
              <a href="tel:+33467451230" className="font-semibold text-slate-700 hover:text-sky-500 transition-colors">
                04 67 45 12 30
              </a>
            </p>

            {/* Badges de confiance */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                    </svg>
                  ),
                  label: "Confirmation immédiate",
                  sub: "Votre créneau est réservé instantanément",
                },
                {
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  ),
                  label: "Rappel SMS",
                  sub: "Un SMS de rappel 24h avant votre RDV",
                },
                {
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  ),
                  label: "Annulation gratuite",
                  sub: "Annulez ou déplacez sans frais jusqu'à 2h avant",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col items-center gap-2 bg-slate-50 rounded-2xl p-5 border border-slate-100"
                >
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white" style={{ backgroundColor: "#3B966E" }}>
                    {item.icon}
                  </div>
                  <p className="font-jakarta font-semibold text-slate-800 text-sm">{item.label}</p>
                  <p className="text-slate-500 text-xs leading-relaxed">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── INFOS PRATIQUES ── */}
        <section id="infos" className="py-24 bg-slate-800 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sky-400 font-semibold text-sm uppercase tracking-widest">
                Comment nous trouver
              </span>
              <h2 className="font-jakarta font-bold text-white text-3xl sm:text-4xl mt-2">
                Infos pratiques
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Adresse */}
              <div className="bg-slate-700/50 rounded-2xl p-7">
                <div className="w-12 h-12 bg-sky-500/20 text-sky-400 rounded-xl flex items-center justify-center mb-5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="font-jakarta font-bold text-white text-lg mb-3">Adresse</h3>
                <p className="text-slate-300 leading-relaxed">
                  5, Place du Nombre d'Or<br />
                  Quartier Antigone<br />
                  34000 Montpellier
                </p>
                <div className="mt-4 pt-4 border-t border-slate-600">
                  <p className="text-slate-400 text-sm flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-sky-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    04 67 45 12 30
                  </p>
                </div>
              </div>

              {/* Horaires */}
              <div className="bg-slate-700/50 rounded-2xl p-7">
                <div className="w-12 h-12 bg-sky-500/20 text-sky-400 rounded-xl flex items-center justify-center mb-5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-jakarta font-bold text-white text-lg mb-3">Horaires d'ouverture</h3>
                <div className="space-y-2">
                  {horaires.map((h) => (
                    <div key={h.jour} className="flex justify-between items-center">
                      <span className="text-slate-300 text-sm">{h.jour}</span>
                      <span className={`text-sm font-medium ${h.heures === "Fermé" ? "text-slate-500" : "text-sky-400"}`}>
                        {h.heures}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-slate-600">
                  <p className="text-slate-400 text-sm">Sur rendez-vous uniquement.</p>
                </div>
              </div>

              {/* Accès */}
              <div className="bg-slate-700/50 rounded-2xl p-7">
                <div className="w-12 h-12 bg-sky-500/20 text-sky-400 rounded-xl flex items-center justify-center mb-5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  </svg>
                </div>
                <h3 className="font-jakarta font-bold text-white text-lg mb-3">Accès & transports</h3>
                <ul className="space-y-3 text-slate-300 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 w-5 h-5 bg-sky-500 text-white text-xs font-bold rounded flex items-center justify-center shrink-0">T</span>
                    <span>
                      <strong className="text-white">Tramway ligne 1</strong> — Arrêt{" "}
                      <em>Antigone</em> (2 min à pied)
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 w-5 h-5 bg-sky-500 text-white text-xs font-bold rounded flex items-center justify-center shrink-0">P</span>
                    <span>
                      <strong className="text-white">Parking</strong> — Parking Antigone souterrain à 100 m
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 w-5 h-5 bg-sky-500 text-white text-xs font-bold rounded flex items-center justify-center shrink-0">♿</span>
                    <span>
                      Cabinet <strong className="text-white">accessible</strong> aux personnes à mobilité réduite
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer className="bg-slate-900 text-slate-400 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
            <div className="flex items-center gap-2">
              <span className="font-jakarta font-bold text-white">Cabinet Kiné Antigone</span>
              <span className="text-slate-600">·</span>
              <span>Montpellier</span>
            </div>
            <div className="flex flex-wrap justify-center sm:justify-end gap-x-4 gap-y-1">
              <span>© 2026 Cabinet Kiné Antigone</span>
              <span className="text-slate-600">·</span>
              <span>Mentions légales</span>
              <span className="text-slate-600">·</span>
              <span>Politique de confidentialité</span>
              <span className="text-slate-600">·</span>
              <span>Site fictif – à des fins de démonstration</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

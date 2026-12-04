//test vscodium
import ServiceCard from './ServiceCard';
import { services } from './services';
import {
  SiFlutter,
  SiJavascript,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiTypescript,
  SiGo,
} from 'react-icons/si';

const techStack = [
  {
    name: 'JavaScript',
    description: 'Monipuolinen teknologia \nmoderneihin verkkosovelluksiin ja toimiviin käyttöliittymiin.',
    cardClassName: 'whitespace-pre-line border border-[#f7df1e]/30 bg-[#2a2408] text-[#f7df1e] shadow-[0_20px_50px_rgba(247,223,30,0.12)]',
    descriptionClassName: 'text-[#fff6bf]',
    Icon: SiJavascript,
  },
  {
    name: 'TypeScript',
    description: 'Tuo kehitykseen selkeyttä,\nennakoitavuutta ja parempaa ylläpidettävyyttä.',
    cardClassName: 'whitespace-pre-line border border-[#3178c6]/30 bg-[#0d223a] text-[#5eb3ff] shadow-[0_20px_50px_rgba(49,120,198,0.14)]',
    descriptionClassName: 'text-[#d7ebff]',
    Icon: SiTypescript,
  },
  {
    name: 'React',
    description: 'Rakennamme nopeita,\nskaalautuvia ja käyttäjäystävällisiä käyttöliittymiä.',
    cardClassName: 'whitespace-pre-line border border-[#61dafb]/30 bg-[#0a222a] text-[#7ee6ff] shadow-[0_20px_50px_rgba(97,218,251,0.14)]',
    descriptionClassName: 'text-[#d5f8ff]',
    Icon: SiReact,
  },
  {
    name: 'Flutter',
    description: 'Tehokas valinta näyttäviin mobiili- ja monialustaisiin sovelluksiin yhdellä koodipohjalla.',
    cardClassName: 'border border-[#42a5f5]/30 bg-[#0c2032] text-[#6fc3ff] shadow-[0_20px_50px_rgba(66,165,245,0.14)]',
    descriptionClassName: 'text-[#d9efff]',
    Icon: SiFlutter,
  },
  {
    name: 'PostgreSQL',
    description: 'Luotettava \ntietokantaratkaisu vaativiin ja \nkasvaviin liiketoimintasovelluksiin.',
    cardClassName: 'border border-[#336791]/30 bg-[#111f2d] text-[#78b4e5] shadow-[0_20px_50px_rgba(51,103,145,0.14)]',
    descriptionClassName: 'text-[#dbefff]',
    Icon: SiPostgresql,
  },
  {
    name: 'Golang',
    description: 'Sopii erinomaisesti suorituskykyisiin taustajärjestelmiin ja skaalautuviin API-ratkaisuihin.',
    cardClassName: 'border border-[#00add8]/30 bg-[#0b1d24] text-[#54d7ff] shadow-[0_20px_50px_rgba(0,173,216,0.14)]',
    descriptionClassName: 'text-[#d6f8ff]',
    Icon: SiGo,
  },
  {
    name: 'Node.js',
    description: 'Nopea ja joustava vaihtoehto palvelinlogiikkaan, integraatioihin ja API-kehitykseen.',
    cardClassName: 'border border-[#8cc84b]/30 bg-[#17200f] text-[#9de15a] shadow-[0_20px_50px_rgba(140,200,75,0.14)]',
    descriptionClassName: 'text-[#ebffd4]',
    Icon: SiNodedotjs,
  },
];

function YrityksenKotisivu() {

  return (
    <div className="font-sans text-gray-300 bg-slate-900">
      <header className="bg-[#2f3c69] text-white py-12 md:py-16 px-6 md:px-12 text-center relative overflow-hidden min-h-[600px] flex items-center">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="/bannerfrontpage.avif" // Viittaus public-kansioon
            alt="Taustakuva"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">

            <img
              src="/IisiDuuni..png" // Viittaus public-kansioon
              alt="IisiDuuni Logo"
              className="max-w-[420px] md:max-w-[420px] lg:max-w-[520px] xl:max-w-[620px] w-full object-contain items-center justify-center mx-auto"
              style={{ height: 'auto' }}
            />


          {/* Pääotsikko */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 max-w-5xl mx-auto">
            IT-kumppani yrityksille
          </h1>

          <div className="flex flex-col md:flex-row flex-wrap justify-center items-center gap-y-4 gap-x-12 max-w-4xl mx-auto mb-14 text-lg">
            <div className="flex items-center">
              <p>Ohjelmistokehitys</p>
            </div>
            <div className="flex items-center">
              <p>IT-kumppani</p>
            </div>
            <div className="flex items-center">
              <p>Tekoälyratkaisut</p>
            </div>
          </div>

        </div>
      </header>
      <section className="bg-slate-900  px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Otsikko ja lyhyt kuvaus */}
          <div className="text-center mb-10">
            <h2 className="text-5xl font-extrabold mb-4 mt-10 text-white">Palvelut</h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Tarjoamme yrityksille laadukkaita ohjelmointipalveluita, moderneja tekoälyratkaisuja sekä jatkuvaa tukea – kaikki saman katon alta. Palvelumme räätälöidään aina asiakkaan tarpeisiin.
            </p>
          </div>

          {/* Palvelukortit */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                service={service}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Yhteydenotto-osio */}
      <section className="mt-15 px-6 py-1 md:px-12">
        <div className="mx-auto max-w-4xl rounded-3xl bg-[#232b43] px-6 py-12 text-center shadow-[0_24px_80px_rgba(15,23,42,0.35)] md:px-10">
          <h2 className="text-3xl font-bold text-white">Ota yhteyttä</h2>
          <p className="mb-4 text-lg text-gray-300">Kysy lisää palveluistamme tai pyydä tarjous – vastaamme saman päivän aikana!</p>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <a href="tel:+358503631512" className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-lg text-lg transition-colors duration-200 w-full md:w-auto text-center">Soita: 0503631512</a>
            <a href="mailto:info@iisiduuni.fi" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg text-lg transition-colors duration-200 w-full md:w-auto text-center">Lähetä sähköpostia</a>
          </div>
        </div>
      </section>

      {/* Tech stack -osio */}
      <section className="py-10 px-6 md:px-0">
        <div className="max-w-[1320px] mx-auto text-center">
          <h2 className="text-3xl font-extrabold text-white mb-8 tracking-tight">Käyttämämme teknologiat</h2>
          <p className="text-gray-300 mb-10 text-lg max-w-3xl mx-auto">Rakennamme ratkaisut alan johtavilla teknologioilla, jotka takaavat laadun, suorituskyvyn ja skaalautuvuuden.</p>
          <div className="flex flex-wrap lg:flex-nowrap gap-3 sm:gap-4 justify-center items-stretch">
            {techStack.map(({ name, description, cardClassName, descriptionClassName, Icon }) => (
              <div
                key={name}
                className={`w-[min(100%,240px)] sm:w-[calc(50%-0.5rem)] lg:w-[156px] lg:min-w-[156px] min-h-[280px] sm:min-h-[320px] lg:h-[360px] rounded-2xl px-3 py-5 sm:px-4 sm:py-6 flex flex-col items-center min-w-0 overflow-hidden transition-transform duration-200 hover:-translate-y-1 hover:scale-[1.02] ${cardClassName}`}
              >
                <div className="mb-4 flex h-14 w-14 sm:mb-5 sm:h-16 sm:w-16 items-center justify-center rounded-2xl bg-black/15 ring-1 ring-white/10">
                  <Icon className="h-8 w-8 sm:h-9 sm:w-9" aria-hidden="true" />
                </div>
                <span className="mb-3 min-h-[48px] sm:min-h-[56px] flex items-center justify-center text-center text-[0.95rem] sm:text-[1.05rem] leading-5 sm:leading-6 font-bold">{name}</span>
                <span className={`block flex-1 whitespace-pre-line text-[0.84rem] sm:text-[0.9rem] text-center leading-5 sm:leading-6 break-normal [overflow-wrap:anywhere] hyphens-auto ${descriptionClassName}`}>{description}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-slate-950 px-6 py-10">
        <div className="mx-auto grid max-w-5xl gap-8 text-center md:grid-cols-3">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">IisiDuuni</p>
            <p className="text-lg font-semibold text-white">Y-tunnus 3135307-9</p>
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Yhteystiedot</p>
            <a href="mailto:info@iisiduuni.fi" className="block text-lg text-white transition-colors duration-200 hover:text-cyan-300">info@iisiduuni.fi</a>
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Osoite</p>
            <p className="text-lg text-white">Järventaustantie 30 A1</p>
            <p className="text-lg text-white">94400 Keminmaa</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default YrityksenKotisivu;
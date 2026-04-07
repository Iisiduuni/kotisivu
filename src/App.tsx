import ServiceCard from './ServiceCard';
import { services } from './services';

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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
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
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold text-white mb-8 tracking-tight">Käyttämämme teknologiat</h2>
          <p className="text-gray-300 mb-10 text-lg">Rakennamme ratkaisut alan johtavilla teknologioilla, jotka takaavat laadun, suorituskyvyn ja skaalautuvuuden.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 justify-center">
            <div className="bg-[#f7df1e] shadow-lg rounded-xl p-6 flex flex-col items-center transition-transform hover:scale-105">
              <span className="text-black text-2xl font-bold mb-2">JavaScript</span>
              <span className="text-black text-sm text-center">Monipuolinen teknologia moderneihin verkkosovelluksiin ja toimiviin käyttöliittymiin.</span>
            </div>
            <div className="bg-[#3178c6] shadow-lg rounded-xl p-6 flex flex-col items-center transition-transform hover:scale-105">
              <span className="text-white text-2xl font-bold mb-2">TypeScript</span>
              <span className="text-white text-sm text-center">Tuo kehitykseen selkeyttä, ennakoitavuutta ja parempaa ylläpidettävyyttä.</span>
            </div>
            <div className="bg-[#61dafb] shadow-lg rounded-xl p-6 flex flex-col items-center transition-transform hover:scale-105">
              <span className="text-black text-2xl font-bold mb-2">React</span>
              <span className="text-black text-sm text-center">Rakennamme nopeita, skaalautuvia ja käyttäjäystävällisiä käyttöliittymäkokonaisuuksia.</span>
            </div>
            <div className="bg-[#02569b] shadow-lg rounded-xl p-6 flex flex-col items-center transition-transform hover:scale-105">
              <span className="text-white text-2xl font-bold mb-2">Flutter</span>
              <span className="text-white text-sm text-center">Tehokas valinta näyttäviin mobiili- ja monialustaisiin sovelluksiin yhdellä koodipohjalla.</span>
            </div>
            <div className="bg-[#336791] shadow-lg rounded-xl p-6 flex flex-col items-center transition-transform hover:scale-105">
              <span className="text-white text-2xl font-bold mb-2">PostgreSQL</span>
              <span className="text-white text-sm text-center">Luotettava tietokantaratkaisu, joka tukee vaativia ja kasvavia liiketoimintasovelluksia.</span>
            </div>
            <div className="bg-[#3b4652] shadow-lg rounded-xl p-6 flex flex-col items-center transition-transform hover:scale-105">
              <span className="text-[#00add8] text-2xl font-bold mb-2">Golang</span>
              <span className="text-white text-sm text-center">Sopii erinomaisesti suorituskykyisiin taustajärjestelmiin ja skaalautuviin API-ratkaisuihin.</span>
            </div>
            <div className="bg-[#393939] shadow-lg rounded-xl p-6 flex flex-col items-center transition-transform hover:scale-105 md:col-start-2">
              <span className="text-[#8cc84b] text-2xl font-bold mb-2">Node.js</span>
              <span className="text-white text-sm text-center">Nopea ja joustava vaihtoehto palvelinlogiikkaan, integraatioihin ja API-kehitykseen.</span>
            </div>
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
            <p className="text-lg text-white">Kalliokielontie 18 A 4</p>
            <p className="text-lg text-white">94400 Keminmaa</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default YrityksenKotisivu;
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
      <section className="bg-slate-900 py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Otsikko ja lyhyt kuvaus */}
          <div className="text-center mb-10">
            <h2 className="text-5xl font-extrabold mb-4 text-white">Palvelut</h2>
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
      <section className="bg-slate-900 py-16 px-6 md:px-0">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white">Ota yhteyttä</h2>
          <p className="mb-4 text-lg text-gray-300">Kysy lisää palveluistamme tai pyydä tarjous – vastaamme saman päivän aikana!</p>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <a href="tel:+358503631512" className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-lg text-lg transition-colors duration-200 w-full md:w-auto text-center">Soita: 0503631512</a>
            <a href="mailto:info@iisiduuni.fi" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg text-lg transition-colors duration-200 w-full md:w-auto text-center">Lähetä sähköpostia</a>
          </div>
        </div>
      </section>

      {/* Alatunniste */}
      <footer className="bg-slate-900 py-8 px-6 md:px-12 border-t border-slate-700">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {/* Osoite */}
            <div>
              <div className="text-lg mb-2 text-gray-400">📍</div>
              <h3 className="text-gray-200 font-semibold mb-1 text-sm">Osoite</h3>
              <p className="text-gray-400 text-xs">
                Kalliokielontie 18 A 4<br/>
                94400 Keminmaa
              </p>
            </div>

            {/* Yhteystiedot */}
            <div>
              <div className="text-lg mb-2 text-gray-400">📞</div>
              <h3 className="text-gray-200 font-semibold mb-1 text-sm">Yhteystiedot</h3>
              <p className="text-gray-400 text-xs mb-1">
                <a href="tel:+358503631512" className="hover:text-gray-200 transition-colors">0503631512</a>
              </p>
              <p className="text-gray-400 text-xs">
                <a href="mailto:info@iisiduuni.fi" className="hover:text-gray-200 transition-colors">info@iisiduuni.fi</a>
              </p>
            </div>

            {/* Y-tunnus */}
            <div>
              <div className="text-lg mb-2 text-gray-400">🏢</div>
              <h3 className="text-gray-200 font-semibold mb-1 text-sm">Y-tunnus</h3>
              <p className="text-gray-400 text-xs font-mono">3135307-9</p>
            </div>
          </div>

          <div className="border-t border-slate-700 mt-6 pt-4 text-center">
            <p className="text-gray-500 text-xs">© 2026 IisiDuuni. Kaikki oikeudet pidätetään.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default YrityksenKotisivu;
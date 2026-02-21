import { MapPin, Phone, Instagram, Facebook, MapPinned } from 'lucide-react';

export function Footer() {
  const address = "Altınşehir mahallesi üniversite tarafı 30151 sokak 11A no White wafle yanı, Adıyaman";
  const phone = "0505 836 86 02";
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              On Numara <span className="text-red-500">Cağ Kebap</span>
            </h3>
            <p className="text-gray-400 mb-4 italic">
              En güzelinden daha güzeli
            </p>
            <p className="text-gray-400">
              25 yıldır Adıyaman'da geleneksel Erzurum Cağ Kebabı'nın en lezzetlisini sunuyoruz.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-red-500" />
              Adres
            </h4>
            <p className="text-gray-400 mb-6 leading-relaxed">
              {address}
            </p>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-red-500 hover:text-red-400 transition-colors"
            >
              <MapPinned className="w-5 h-5" />
              Google Maps'te Aç
            </a>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Phone className="w-5 h-5 text-red-500" />
              İletişim
            </h4>
            <a
              href={`tel:${phone.replace(/\s/g, '')}`}
              className="text-gray-400 hover:text-white transition-colors text-xl font-semibold block mb-6"
            >
              {phone}
            </a>

            <div>
              <p className="text-sm text-gray-400 mb-3">Bizi Takip Edin</p>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="bg-gray-800 hover:bg-red-600 p-3 rounded-full transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="bg-gray-800 hover:bg-red-600 p-3 rounded-full transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2024 On Numara Cağ Kebap. Tüm hakları saklıdır.
            </p>
            <p className="text-gray-500 text-sm text-center md:text-right">
              25 yıldır lezzet geleneği
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { Flame, Award, Users } from 'lucide-react';

export function About() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Lezzet <span className="text-red-600">Geleneğimiz</span>
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="order-2 md:order-1">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              25 Yıllık Ustalık ve Tutku
            </h3>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              1999 yılından bu yana Adıyaman'da, Erzurum'un eşsiz Cağ Kebap geleneğini
              en otantik haliyle sürdürüyoruz. Her lokmasında 25 yıllık deneyimimizin
              ve tutkumuzun tadını çıkaracağınız kebaplarımız, özenle seçilmiş etler ve
              odun ateşinde pişirme sanatıyla hazırlanır.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Geleneksel lezzetin modern hijyen standartlarıyla buluştuğu mutfağımızda,
              her tabak bir ustalık eseridir.
            </p>

            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-red-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                  <Award className="w-8 h-8 text-red-600" />
                </div>
                <p className="text-2xl font-bold text-gray-900">25+</p>
                <p className="text-sm text-gray-600">Yıl Deneyim</p>
              </div>

              <div className="text-center">
                <div className="bg-red-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                  <Flame className="w-8 h-8 text-red-600" />
                </div>
                <p className="text-2xl font-bold text-gray-900">100%</p>
                <p className="text-sm text-gray-600">Odun Ateşi</p>
              </div>

              <div className="text-center">
                <div className="bg-red-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                  <Users className="w-8 h-8 text-red-600" />
                </div>
                <p className="text-2xl font-bold text-gray-900">1000+</p>
                <p className="text-sm text-gray-600">Mutlu Müşteri</p>
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="relative">
              <div className="absolute -inset-4 bg-red-600 rounded-3xl transform rotate-3"></div>
              <img
                src="https://images.pexels.com/photos/6210959/pexels-photo-6210959.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Geleneksel Cağ Kebap hazırlığı"
                className="relative rounded-3xl shadow-2xl w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

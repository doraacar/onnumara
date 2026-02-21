import { Flame, ChefHat, Star } from 'lucide-react';

export function Menu() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            <span className="text-red-600">Özel</span> Lezzetimiz
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600">Erzurum'un efsanevi tadı, Adıyaman'da</p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="relative h-[400px] md:h-auto">
                <img
                  src="https://images.pexels.com/photos/2233729/pexels-photo-2233729.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Erzurum Cağ Kebabı"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-6 right-6 bg-red-600 text-white px-4 py-2 rounded-full font-bold shadow-lg">
                  Özel Tarif
                </div>
              </div>

              <div className="p-8 md:p-12">
                <div className="flex items-center gap-2 mb-4">
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                </div>

                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  Erzurum Cağ Kebabı
                </h3>

                <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                  Özenle seçilmiş kuzu etinden hazırlanan, geleneksel baharatlarımızla
                  marine edilen ve odun ateşinde ustalıkla pişirilen cağ kebabımız,
                  Erzurum'un özgün lezzetini sofralarınıza taşıyor.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <div className="bg-red-50 rounded-full p-2 mt-1">
                      <Flame className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Odun Ateşinde</h4>
                      <p className="text-gray-600">Geleneksel yöntemle, yavaş ateşte pişirilir</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="bg-red-50 rounded-full p-2 mt-1">
                      <ChefHat className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Usta Ellerde</h4>
                      <p className="text-gray-600">25 yıllık deneyimle özel olarak hazırlanır</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="bg-red-50 rounded-full p-2 mt-1">
                      <Star className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Taze Malzeme</h4>
                      <p className="text-gray-600">Sadece günlük taze kuzu eti kullanılır</p>
                    </div>
                  </div>
                </div>

                <div className="bg-red-50 border-l-4 border-red-600 p-4 rounded">
                  <p className="text-gray-700 italic">
                    "Her lokmada Erzurum'un ruhunu hissedeceksiniz"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

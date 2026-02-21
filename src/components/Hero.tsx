import { MessageCircle } from 'lucide-react';

export function Hero() {
  const handleWhatsAppClick = () => {
    const phoneNumber = '905058368602';
    const message = 'Sipariş vermek istiyorum.';
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://j7ptrdd2q7.ufs.sh/f/O28pM5hUrXW3k3wRiwQldXTKaBx0GUvehH8tMyRV3CgfFY7k)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in">
        <div className="mb-6">
          <img
            src="https://j7ptrdd2q7.ufs.sh/f/O28pM5hUrXW3NW6PgM91JogvAsXzGpjRxeklrPdNMUa3Sf0V"
            alt="On Numara Cağ Kebap Logo"
            className="w-24 h-24 md:w-32 md:h-32 mx-auto rounded-full object-cover shadow-2xl border-4 border-red-600"
          />
        </div>

        <div className="mb-6">
          <div className="inline-block bg-red-600 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
            25 Yıllık Deneyim
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-2xl leading-tight">
          On Numara<br />
          <span className="text-red-500">Cağ Kebap</span>
        </h1>

        <p className="text-2xl md:text-3xl text-white mb-8 font-light italic drop-shadow-lg">
          En güzelinden daha güzeli
        </p>

        <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
          Adıyaman'ın kalbinde, 25 yıldır geleneksel Erzurum Cağ Kebabı'nın en lezzetlisini sunuyoruz
        </p>

        <button
          onClick={handleWhatsAppClick}
          className="bg-red-600 hover:bg-red-700 text-white px-10 py-4 rounded-full text-lg font-semibold shadow-2xl transition-all duration-300 hover:scale-105 inline-flex items-center gap-3 group"
        >
          <MessageCircle className="w-6 h-6 group-hover:rotate-12 transition-transform" />
          WhatsApp'tan Sipariş Ver
        </button>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white rounded-full"></div>
        </div>
      </div>
    </section>
  );
}

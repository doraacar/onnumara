import { MessageCircle } from 'lucide-react';

export function WhatsAppButton() {
  const phoneNumber = '905058368602';
  const message = 'Merhaba, On Numara Cağ Kebap hakkında bilgi almak istiyorum.';

  const handleClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-2xl z-50 transition-all duration-300 hover:scale-110 group"
      aria-label="WhatsApp ile iletişime geç"
    >
      <MessageCircle className="w-7 h-7 animate-pulse group-hover:animate-none" />
    </button>
  );
}

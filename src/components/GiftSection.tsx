import { useState } from 'react';
import { Gift, Copy, Check, MapPin, CreditCard } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function GiftSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isOpen] = useState(true); // Always open by default

  const bankAccounts = [
    {
      id: 'bni',
      bankName: 'Bank BNI',
      accountNumber: '0824002886',
      recipient: 'Maria Sofina Pasaribu',
    },
    {
      id: 'bri',
      bankName: 'Bank BRI',
      accountNumber: '0282 0108 1620 500',
      recipient: 'Maria Sofina Pasaribu',
    },
  ];

  const giftAddress = {
    id: 'address',
    name: 'Alamat Pengiriman Kado',
    address: 'Hutatoruan III, Kec. Tarutung, Kabupaten Tapanuli Utara, Sumatera Utara',
    recipient: 'Maria Sofina / Hilarius Wilmar',
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  return (
    <div id="gift-section" className="py-10 px-6 bg-wedding-neutral/50 border border-wedding-sage/20 rounded-3xl text-center my-8">
      <div className="flex flex-col items-center mb-6">
        <div className="w-12 h-12 bg-wedding-green/10 rounded-full flex items-center justify-center text-wedding-green mb-3">
          <Gift className="w-6 h-6" />
        </div>
        <span className="font-cursive text-3xl text-wedding-sage block">Wedding Gift</span>
        <h2 className="font-serif text-2xl font-bold text-wedding-green">Amplop Digital</h2>
        <div className="w-10 h-0.5 bg-wedding-gold mx-auto mt-2 rounded-full" />
      </div>

      <p className="text-xs text-stone-600 leading-relaxed max-w-xs mx-auto mb-6">
        Kemudahan bagi bapak/ibu/saudara/i yang ingin mengirimkan ucapan syukur ataupun tanda kasih bagi kedua mempelai melalui transaksi nontunai maupun kado.
      </p>

      {/* Button Title Only - No Functionality */}
      <button
        id="toggle-gift-btn"
        disabled
        className="px-6 py-3 bg-wedding-green text-wedding-neutral font-semibold rounded-xl text-xs uppercase tracking-wider shadow-md cursor-default opacity-90"
      >
        Kirim Hadiah
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="overflow-hidden mt-6 text-left space-y-4"
          >
            {/* Bank Accounts List */}
            {bankAccounts.map((account) => (
              <div
                key={account.id}
                className="bg-white rounded-2xl p-5 border border-stone-100 shadow-sm flex items-start justify-between space-x-3 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-1.5">
                    <CreditCard className="w-4 h-4 text-wedding-sage" />
                    <span className="text-xs font-bold text-wedding-green font-sans tracking-wide uppercase">
                      {account.bankName}
                    </span>
                  </div>
                  <p className="font-serif text-lg font-bold text-stone-800 my-1 font-mono">
                    {account.accountNumber}
                  </p>
                  <p className="text-[0.72rem] text-stone-500 font-sans">
                    a.n. <span className="font-semibold">{account.recipient}</span>
                  </p>
                </div>

                <button
                  id={`copy-account-${account.id}`}
                  onClick={() => handleCopy(account.id, account.accountNumber)}
                  className={`p-2.5 rounded-xl border flex items-center justify-center transition-all ${
                    copiedId === account.id
                      ? 'bg-wedding-green border-wedding-green text-white'
                      : 'border-slate-200 text-stone-500 hover:bg-stone-50'
                  }`}
                  title="Copy account number"
                >
                  {copiedId === account.id ? (
                    <Check className="w-4 h-4 text-white" />
                  ) : (
                    <Copy className="w-4 h-4 text-stone-500" />
                  )}
                </button>
              </div>
            ))}

            {/* Gift delivery Address Account */}
            <div className="bg-white rounded-2xl p-5 border border-stone-100 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1.5">
                  <MapPin className="w-4 h-4 text-wedding-sage" />
                  <span className="text-xs font-bold text-wedding-green font-sans tracking-wide uppercase">
                    Kirim Kado / Logistik
                  </span>
                </div>

                <button
                  id="copy-address-btn"
                  onClick={() => handleCopy(giftAddress.id, giftAddress.address)}
                  className={`p-2.5 rounded-xl border flex items-center justify-center transition-all ${
                    copiedId === giftAddress.id
                      ? 'bg-wedding-green border-wedding-green text-white'
                      : 'border-slate-200 text-stone-500 hover:bg-stone-50'
                  }`}
                  title="Copy shipping address"
                >
                  {copiedId === giftAddress.id ? (
                    <Check className="w-4 h-4 text-white" />
                  ) : (
                    <Copy className="w-4 h-4 text-stone-500" />
                  )}
                </button>
              </div>

              <div className="text-xs text-stone-700 bg-stone-50 p-3 rounded-xl border border-stone-100 space-y-2">
                <p className="font-semibold text-wedding-green">{giftAddress.name}</p>
                <p className="text-stone-600 leading-normal text-[0.72rem]">{giftAddress.address}</p>
                <p className="text-[0.68rem] text-stone-500 italic"> Penerima: {giftAddress.recipient}</p>
                
                {/* Embedded Google Map for Shipping Address */}
                <div className="relative aspect-video w-full rounded-xl overflow-hidden shadow-inner border border-stone-100 mt-2">
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1032.6093971425742!2d98.97437608712613!3d1.9954780452487058!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x302e6faf0e70435f%3A0x86a20cd5aaee6718!2sHutatoruan%20III%2C%20Kec.%20Tarutung%2C%20Kabupaten%20Tapanuli%20Utara%2C%20Sumatera%20Utara!5e0!3m2!1sid!2sid!4v1781676508609!5m2!1sid!2sid"
                    title="Alamat Pengiriman Kado - Hutatoruan III Tarutung"
                    frameBorder="0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

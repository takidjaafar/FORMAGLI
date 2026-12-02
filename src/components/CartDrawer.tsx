import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  CartItem,
  CustomerOrderForm,
  Language,
  MenuItem,
  OrderValidationErrors,
  SiteConfig,
} from '../types/menu';
import {
  buildWhatsAppUrl,
  calculateCartTotals,
  formatWhatsAppReceipt,
  validateOrderForm,
} from '../utils/orderLogic';

interface CartDrawerProps {
  isOpen: boolean;
  lang: Language;
  siteConfig: SiteConfig;
  cart: CartItem[];
  onClose: () => void;
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onUpdateNote: (itemId: string, note: string) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  lang,
  siteConfig,
  cart,
  onClose,
  onAddToCart,
  onUpdateQuantity,
  onUpdateNote,
  onRemoveItem,
  onClearCart,
}) => {
  const isAr = lang === 'ar';
  const currency = isAr ? 'دج' : 'DZD';

  const [form, setForm] = useState<CustomerOrderForm>({
    customerName: '',
    phone: '',
    address: '',
    fulfillmentType: 'delivery',
  });
  const [errors, setErrors] = useState<OrderValidationErrors>({});
  const [receiptData, setReceiptData] = useState<{ text: string; url: string } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const totals = calculateCartTotals(cart, form.fulfillmentType, siteConfig.delivery);
  const remainingForMinOrder = Math.max(0, totals.minOrderDzd - totals.subtotalDzd);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0 || totals.belowMinimumOrder) return;

    const validationErrors = validateOrderForm(form, lang);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const receiptText = formatWhatsAppReceipt(cart, form, totals, lang);
    const whatsappUrl = buildWhatsAppUrl(siteConfig.whatsappNumber, receiptText);
    setReceiptData({ text: receiptText, url: whatsappUrl });
  };

  const handleCopyReceipt = async () => {
    if (!receiptData) return;
    try {
      await navigator.clipboard.writeText(receiptData.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if restricted in sandbox
    }
  };

  const handleStartNewOrder = () => {
    setReceiptData(null);
    setErrors({});
    onClearCart();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      {/* Always slides/opens from the right side */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className="fixed inset-y-0 right-0 flex h-full w-full max-w-md flex-col border-l border-white/15 bg-[#121212] text-white shadow-2xl"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#F5B014]" aria-hidden="true" />
            <h2 id="cart-drawer-title" className="text-lg font-extrabold text-white">
              {isAr ? 'سلة طلباتك' : 'Votre Commande'}
            </h2>
            {totals.itemCount > 0 && (
              <span className="font-mono-nums text-xs font-bold text-[#FFD15C]">
                ({totals.itemCount})
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق السلة' : 'Fermer le panier'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-[#E0E0E0] transition-colors hover:border-[#F5B014] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {receiptData ? (
            /* WhatsApp Receipt Ready State */
            <div data-testid="whatsapp-receipt-card" className="space-y-5">
              <div className="rounded-xl border border-[#F5B014]/50 bg-[#1A1A1A] p-4">
                <p className="text-sm font-bold text-[#FFD15C]">
                  {isAr
                    ? 'طلبك جاهز للإرسال عبر واتساب!'
                    : 'Votre commande est prête pour WhatsApp !'}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#E0E0E0]">
                  {isAr
                    ? 'اضغط على الزر الأخضر أدناه لفتح محادثة واتساب مطعم فرمجلي بالرسالة المنسقة تلقائياً.'
                    : 'Cliquez ci-dessous pour ouvrir WhatsApp avec votre reçu pré-rempli.'}
                </p>
              </div>

              <pre className="whitespace-pre-wrap rounded-xl border border-white/10 bg-[#0F0F0F] p-4 font-sans text-xs leading-relaxed text-[#E0E0E0]">
                {receiptData.text.replace(/[*_]/g, '')}
              </pre>

              <div className="space-y-3">
                <a
                  href={receiptData.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-extrabold text-[#0F0F0F] transition-opacity hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {isAr ? 'فتح واتساب وإرسال الطلب' : 'Ouvrir WhatsApp et envoyer'}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyReceipt}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#1A1A1A] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:border-[#F5B014]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#25D366]" />
                      <span>{isAr ? 'تم نسخ الفاتورة' : 'Reçu copié'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#FFD15C]" />
                      <span>{isAr ? 'نسخ نص الطلب' : 'Copier le récapitulatif'}</span>
                    </>
                  )}
                </button>

                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setReceiptData(null)}
                    className="text-xs font-semibold text-[#E0E0E0] underline hover:text-[#FFD15C]"
                  >
                    {isAr ? 'تعديل الطلب' : 'Modifier la commande'}
                  </button>
                  <button
                    type="button"
                    onClick={handleStartNewOrder}
                    className="text-xs font-semibold text-[#FFD15C] underline hover:text-white"
                  >
                    {isAr ? 'بدء طلب جديد' : 'Nouvelle commande'}
                  </button>
                </div>
              </div>
            </div>
          ) : cart.length === 0 ? (
            /* Empty Cart State */
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#1A1A1A]">
                <ShoppingBag className="h-7 w-7 text-[#F5B014]" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">
                {isAr ? 'سلتك فارغة حالياً' : 'Votre panier est vide'}
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#E0E0E0]/80">
                {isAr
                  ? 'أضف كسرة محشية ساخنة أو ساندويتش الثلاث أجبان للبدء.'
                  : 'Ajoutez une Kesra farcie ou un sandwich Trois Fromages pour commencer.'}
              </p>

              {siteConfig.menuItems[0] && (
                <button
                  type="button"
                  onClick={() => onAddToCart(siteConfig.menuItems[0])}
                  className="mt-6 rounded-xl bg-[#F5B014] px-5 py-3 text-sm font-bold text-[#0F0F0F] transition-colors hover:bg-[#FFD15C]"
                >
                  {isAr
                    ? `+ أضف الأكثر طلباً: ${siteConfig.menuItems[0].name.ar}`
                    : `+ Ajouter : ${siteConfig.menuItems[0].name.fr}`}
                </button>
              )}
            </div>
          ) : (
            /* Populated Cart + Checkout Form */
            <form id="whatsapp-checkout-form" onSubmit={handleSubmitOrder} className="space-y-6">
              {/* Minimum Order Warning Banner */}
              {totals.belowMinimumOrder && (
                <div
                  role="status"
                  data-testid="min-order-warning"
                  className="flex items-start gap-2.5 rounded-xl border border-amber-400/50 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD15C]" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-[#FFD15C]">
                      {isAr
                        ? `الحد الأدنى للطلب للتوصيل هو ${totals.minOrderDzd} دج`
                        : `Minimum de commande en livraison : ${totals.minOrderDzd} DZD`}
                    </p>
                    <p className="mt-0.5">
                      {isAr
                        ? `أضف منتجات بقيمة ${remainingForMinOrder} دج لإتمام التوصيل، أو اختر الاستلام من المحل مجاناً.`
                        : `Ajoutez ${remainingForMinOrder} DZD pour la livraison, ou choisissez le retrait gratuit sur place.`}
                    </p>
                  </div>
                </div>
              )}

              {/* Items List */}
              <div className="space-y-4">
                {cart.map(({ item, quantity, note }) => (
                  <div
                    key={item.id}
                    data-testid={`cart-item-${item.id}`}
                    className="rounded-xl border border-white/10 bg-[#1A1A1A] p-3.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-white">{item.name[lang]}</h3>
                        <p className="font-mono-nums mt-0.5 text-xs font-semibold text-[#FFD15C]">
                          {item.priceDzd * quantity} {currency}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          aria-label={
                            isAr
                              ? `إنقاص ${item.name.ar}`
                              : `Diminuer ${item.name.fr}`
                          }
                          className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-[#0F0F0F] text-white hover:border-[#F5B014]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="font-mono-nums min-w-5 text-center text-xs font-bold">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          aria-label={
                            isAr
                              ? `زيادة ${item.name.ar}`
                              : `Augmenter ${item.name.fr}`
                          }
                          className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#F5B014] text-[#0F0F0F] hover:bg-[#FFD15C]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={
                            isAr
                              ? `حذف ${item.name.ar}`
                              : `Supprimer ${item.name.fr}`
                          }
                          className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#E0E0E0]/60 hover:bg-red-500/15 hover:text-red-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Item Note Input */}
                    <div className="mt-3">
                      <label htmlFor={`note-${item.id}`} className="sr-only">
                        {isAr ? `ملاحظات على ${item.name.ar}` : `Note pour ${item.name.fr}`}
                      </label>
                      <input
                        id={`note-${item.id}`}
                        type="text"
                        value={note}
                        onChange={(e) => onUpdateNote(item.id, e.target.value)}
                        placeholder={
                          isAr
                            ? 'ملاحظة (مثال: بدون بصل، زيادة فرماج)'
                            : 'Note (ex: sans oignons, extra fromage)'
                        }
                        className="w-full rounded-lg border border-white/10 bg-[#0F0F0F] px-3 py-1.5 text-xs text-white placeholder:text-white/40 focus:border-[#F5B014] focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Fulfillment Toggle */}
              <div>
                <span className="mb-2 block text-xs font-bold text-[#E0E0E0]">
                  {isAr ? 'طريقة الاستلام' : 'Mode de réception'}
                </span>
                <div className="grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-[#0F0F0F] p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setForm((prev) => ({ ...prev, fulfillmentType: 'delivery' }));
                      setErrors((prev) => ({ ...prev, address: undefined }));
                    }}
                    aria-pressed={form.fulfillmentType === 'delivery'}
                    className={`rounded-lg py-2 text-xs font-bold transition-colors ${
                      form.fulfillmentType === 'delivery'
                        ? 'bg-[#F5B014] text-[#0F0F0F]'
                        : 'text-[#E0E0E0] hover:text-white'
                    }`}
                  >
                    {isAr ? 'توصيل (باب الزوار / الجزائر)' : 'Livraison (Bab Ezzouar)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setForm((prev) => ({ ...prev, fulfillmentType: 'pickup' }));
                      setErrors((prev) => ({ ...prev, address: undefined }));
                    }}
                    aria-pressed={form.fulfillmentType === 'pickup'}
                    className={`rounded-lg py-2 text-xs font-bold transition-colors ${
                      form.fulfillmentType === 'pickup'
                        ? 'bg-[#F5B014] text-[#0F0F0F]'
                        : 'text-[#E0E0E0] hover:text-white'
                    }`}
                  >
                    {isAr ? 'استلام من المحل (مجاني)' : 'Retrait sur place (Gratuit)'}
                  </button>
                </div>
              </div>

              {/* Customer Details Inputs */}
              <div className="space-y-3.5">
                <div>
                  <label
                    htmlFor="customer-name"
                    className="mb-1.5 block text-xs font-semibold text-[#E0E0E0]"
                  >
                    {isAr ? 'الاسم الكامل' : 'Nom complet'}
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    value={form.customerName}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, customerName: e.target.value }));
                      setErrors((prev) => ({ ...prev, customerName: undefined }));
                    }}
                    placeholder={isAr ? 'مثال: أمين بوزيدي' : 'Ex: Amine Bouzidi'}
                    className="w-full rounded-lg border border-white/15 bg-[#0F0F0F] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#F5B014] focus:outline-none"
                  />
                  {errors.customerName && (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-400">
                      {errors.customerName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="customer-phone"
                    className="mb-1.5 block text-xs font-semibold text-[#E0E0E0]"
                  >
                    {isAr ? 'رقم الهاتف' : 'Téléphone'}
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    dir="ltr"
                    value={form.phone}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, phone: e.target.value }));
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="0672 69 04 70"
                    className="font-mono-nums w-full rounded-lg border border-white/15 bg-[#0F0F0F] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#F5B014] focus:outline-none"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-400">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {form.fulfillmentType === 'delivery' && (
                  <div>
                    <label
                      htmlFor="customer-address"
                      className="mb-1.5 block text-xs font-semibold text-[#E0E0E0]"
                    >
                      {isAr ? 'عنوان التوصيل في باب الزوار / الجزائر' : 'Adresse de livraison à Bab Ezzouar / Alger'}
                    </label>
                    <input
                      id="customer-address"
                      type="text"
                      value={form.address}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, address: e.target.value }));
                        setErrors((prev) => ({ ...prev, address: undefined }));
                      }}
                      placeholder={
                        isAr
                          ? 'الحي، الشارع، أو نقطة دالة قريبة'
                          : 'Quartier, rue ou point de repère'
                      }
                      className="w-full rounded-lg border border-white/15 bg-[#0F0F0F] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#F5B014] focus:outline-none"
                    />
                    {errors.address && (
                      <p role="alert" className="mt-1 text-xs font-medium text-red-400">
                        {errors.address}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer Totals + Submit CTA */}
        {cart.length > 0 && !receiptData && (
          <div className="border-t border-white/10 bg-[#161616] p-5">
            <div className="space-y-2 text-xs text-[#E0E0E0]">
              <div className="flex items-center justify-between">
                <span>{isAr ? 'المجموع الفرعي' : 'Sous-total'}</span>
                <span className="font-mono-nums font-semibold">
                  {totals.subtotalDzd} {currency}
                </span>
              </div>

              {form.fulfillmentType === 'delivery' && (
                <div className="flex items-center justify-between">
                  <span>{isAr ? 'التوصيل (باب الزوار / الجزائر)' : 'Livraison Alger'}</span>
                  <span className="font-mono-nums font-semibold text-[#FFD15C]">
                    {totals.deliveryFeeDzd === 0
                      ? isAr
                        ? 'مجاني'
                        : 'Gratuite'
                      : `${totals.deliveryFeeDzd} ${currency}`}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-base font-extrabold text-white">
                <span>{isAr ? 'الإجمالي' : 'Total'}</span>
                <span data-testid="cart-total" className="font-mono-nums text-[#FFD15C]">
                  {totals.totalDzd} {currency}
                </span>
              </div>
            </div>

            <button
              type="submit"
              form="whatsapp-checkout-form"
              disabled={totals.belowMinimumOrder}
              className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-extrabold transition-colors ${
                totals.belowMinimumOrder
                  ? 'cursor-not-allowed bg-white/15 text-white/45'
                  : 'gold-glow-btn bg-[#F5B014] text-[#0F0F0F] hover:bg-[#FFD15C]'
              }`}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>
                {isAr ? 'إتمام الطلب عبر واتساب' : 'Envoyer la commande sur WhatsApp'}
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

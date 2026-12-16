import { WhatsappButton } from "@/components/shared/whatsapp-button";

export function MobileWhatsappBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-card px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <WhatsappButton className="w-full" />
    </div>
  );
}

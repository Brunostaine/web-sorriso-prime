import { Button } from "@/components/ui/button";
import { SITE } from "@/config/site";
import { buildWhatsappUrl } from "@/utils/build-whatsapp-url";

interface WhatsappButtonProps {
  label?: string;
  message?: string;
  className?: string;
}

export function WhatsappButton({
  label = SITE.whatsappLabel,
  message = SITE.whatsappMessage,
  className,
}: WhatsappButtonProps) {
  return (
    <Button asChild size="pill" className={className}>
      <a href={buildWhatsappUrl(message, SITE.whatsappNumber)} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    </Button>
  );
}

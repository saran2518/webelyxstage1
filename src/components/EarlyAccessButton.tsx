import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { Dialog, DialogTrigger, DialogPortal, DialogOverlay, DialogClose, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { media, social } from "@/content/media";
import Wordmark from "@/components/Wordmark";
import InstagramGlyph from "@/components/InstagramGlyph";
import styles from "./EarlyAccessButton.module.css";

// Paste the Google Play link here when it is ready. While empty, the button
// opens the Instagram coming-soon popup; once set, it links straight to the store.
export const PLAY_STORE_URL = "";
// Paste the App Store link here when it is ready. While it is empty the
// footer badge stays visible without a link.
export const APP_STORE_URL = "";

const EarlyAccessButton = ({ className }: { className?: string }) => {
  const base =
    "early-access-action btn-glow h-auto rounded-lg px-7 py-3.5 font-sans text-sm font-medium shadow-soft";

  if (!PLAY_STORE_URL) {
    return (
      <Dialog>
        <DialogTrigger asChild>
          <Button type="button" className={cn(base, className, styles.trigger)}>
            Get early access
          </Button>
        </DialogTrigger>
        <DialogPortal>
          <DialogOverlay className={styles.scrim} />
          {/* Use the shared dialog primitives with custom content to keep exactly one close button. */}
          <DialogPrimitive.Content className={styles.card} data-early-access-popup="">
            <DialogClose className={styles.close} aria-label="Close">
              <X size={20} aria-hidden="true" />
            </DialogClose>
            <div className={styles.lockup}>
              <img src={media.brand.icon} alt="" className={styles.icon} />
              <Wordmark variant="dark" className={styles.wordmark} />
            </div>
            <DialogTitle className={styles.title}>Launching soon<br />in Bengaluru</DialogTitle>
            <DialogDescription className={styles.description}>Follow our Instagram page for updates.</DialogDescription>
            <a className={styles.follow} href={social.instagram} target="_blank" rel="noopener noreferrer">
              <InstagramGlyph size={20} />
              Follow @elyxer.co
            </a>
          </DialogPrimitive.Content>
        </DialogPortal>
      </Dialog>
    );
  }

  return (
    <Button asChild className={cn(base, className)}>
      <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
        Get early access
      </a>
    </Button>
  );
};

export default EarlyAccessButton;

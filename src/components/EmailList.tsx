import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { toast } from 'sonner';
import { CONTACT_EMAILS } from '@/data/profile';

/** Primary and secondary email, each with a mail link and a copy button. */
const EmailList = () => {
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(timer.current), []);

  const copyEmail = async (address: string) => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(address);
      toast.success('Email copied to clipboard!', { description: address });
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(null), 2500);
    } catch {
      toast.error('Could not copy the email', { description: address });
    }
  };

  return (
    <ul className="space-y-2">
      {CONTACT_EMAILS.map(({ label, address }) => (
        <li key={address} className="flex items-center justify-between gap-2">
          <a
            href={`mailto:${address}`}
            className="min-w-0 min-h-11 flex flex-col justify-center text-muted-foreground hover:text-primary transition-colors"
          >
            <span className="text-xs font-semibold text-foreground">{label}</span>
            <span className="text-xs break-words">
              {address.split('@')[0]}
              <wbr />@{address.split('@')[1]}
            </span>
          </a>
          <button
            type="button"
            onClick={() => void copyEmail(address)}
            aria-label={`Copy ${label.toLowerCase()}`}
            title={`Copy ${label.toLowerCase()}`}
            className="shrink-0 w-11 h-11 rounded-xl flex items-center justify-center text-primary border border-primary/30 hover:border-primary transition-colors"
          >
            {copied === address ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          </button>
        </li>
      ))}
    </ul>
  );
};

export default EmailList;

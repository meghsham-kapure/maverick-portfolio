import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { PageShell, SectionHeader } from "@/components/layout/PageShell";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { CONTACT } from "@/constants/contact";
import { SOCIAL_CARDS } from "@/constants/links";

type FormField = "name" | "email" | "subject" | "message";

function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

const Contact = () => {
  const now = useNow();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [didSubmit, setDidSubmit] = useState(false);
  const [touched, setTouched] = useState<Record<FormField, boolean>>({
    name: false,
    email: false,
    subject: false,
    message: false,
  });
  const [formValues, setFormValues] = useState<Record<FormField, string>>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const dateStr = now.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "2-digit", year: "numeric" });
  const timeStr = now.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });

  function handleFieldBlur(e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = e.target.name as FormField;
    setTouched((prev) => ({ ...prev, [field]: true }));
  }

  function handleFieldChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = e.target.name as FormField;
    setFormValues((prev) => ({ ...prev, [field]: e.target.value }));
  }

  function shouldShowError(field: FormField) {
    const shouldValidateField = didSubmit || touched[field];

    if (!shouldValidateField) {
      return false;
    }

    const value = formValues[field].trim();
    if (!value) {
      return true;
    }

    if (field === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return !emailRegex.test(value);
    }

    return false;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setDidSubmit(true);
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      subject: String(formData.get("subject") || "").trim(),
      message: String(formData.get("message") || "").trim(),
    };
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!payload.name || !payload.email || !payload.subject || !payload.message) {
      toast.error("Please fill all required fields.");
      return;
    }

    if (!emailRegex.test(payload.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";
      const response = await fetch(`${apiBaseUrl}/feedback`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to submit form.");
      }

      toast.success("Message sent! I'll get back to you soon.");
      form.reset();
      setDidSubmit(false);
      setTouched({
        name: false,
        email: false,
        subject: false,
        message: false,
      });
      setFormValues({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Something went wrong while sending your message.";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  const cards = [
    {
      icon: "bi-geo-alt",
      title: "I'm Based In",
      content: (
        <div><div className="text-sm text-muted-foreground font-mono">
          Ratnagiri, Maharashtra, India
        </div>
          <div className="text-sm text-muted-foreground font-mono">{dateStr} | {timeStr}</div></div>
      ),
    },
    {
      icon: "bi-share",
      title: (
        <span>
          Social <span className="text-accent">Space</span>{" "}
          <span className="ml-1 px-1.5 py-0.5 rounded text-[10px] bg-muted">BETA</span>
        </span>
      ),
      content: (
        <div className="flex flex-wrap items-center gap-4 mt-1">
          {SOCIAL_CARDS.map((social) => (
            <a key={social.platform} href={social.url} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-accent transition-colors text-lg" aria-label={social.platform} title={social.platform}>
              <i className={`bi ${social.icon}`} />
            </a>
          ))}
        </div>
      ),
    },
    {
      icon: "bi-envelope",
      title: "Email Me",
      content: (
        <a href={`mailto:${CONTACT.email}`} className="text-accent text-sm hover:underline">
          {CONTACT.email}
        </a>
      ),
    },
    {
      icon: "bi-telephone",
      title: "Call Me",
      content: <div className="text-sm text-muted-foreground">{CONTACT.phone}</div>,
    },
  ];

  return (
    <PageShell>
      <SectionHeader eyebrow="Contact" title="CONTACT ME" />

      <motion.div
        variants={stagger(0.06)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid md:grid-cols-2 gap-5 items-stretch"
      >
        {cards.map((c, i) => (
          <motion.div key={i} variants={fadeUp} className="info-card h-full w-full flex items-start gap-4">
            <span className="size-12 rounded-full bg-muted flex items-center justify-center text-accent shrink-0">
              <i className={`bi ${c.icon} text-lg`} />
            </span>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-bold mb-1">{c.title}</h3>
              {c.content}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-20">
        <div className="section-eyebrow">Connect</div>
        <h2 className="section-title">LEAVE A MESSAGE</h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 items-stretch">
        {/* Terminal-style left */}
        <div className="info-card font-mono text-sm h-full flex flex-col justify-center">
          <h3 className="text-3xl font-bold flex items-center gap-3">
            Hello Ji <span>👋</span>
          </h3>
          <div className="mt-6 space-y-4 text-muted-foreground">
            <p>Thanks for stopping by. Always happy to connect.</p>
            <p>
              Curious about my work? Have questions about something in my portfolio? Let's chat about it — no formalities, just a good conversation.
            </p>
            <p>
              Whether you're exploring, looking for ideas, or thinking we could build something together, feel free to reach out anytime.
            </p>
            <p>Looking forward to hearing from you 🙏</p>
          </div>
        </div>

        {/* Form */}
        <div className="info-card h-full flex flex-col justify-center">
          <form onSubmit={onSubmit} className="space-y-4 w-full" noValidate>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <input required name="name" value={formValues.name} onChange={handleFieldChange} onBlur={handleFieldBlur} placeholder="Your Name" className="px-4 py-3 rounded-xl bg-background border border-border/50 focus:border-accent focus:outline-none w-full transition-colors" />
                <span className={`text-red-500 text-xs mt-1 block ${shouldShowError("name") ? "" : "hidden"}`}>Name required</span>
              </div>
              <div>
                <input required type="email" name="email" value={formValues.email} onChange={handleFieldChange} onBlur={handleFieldBlur} placeholder="Your Email" className="px-4 py-3 rounded-xl bg-background border border-border/50 focus:border-accent focus:outline-none w-full transition-colors" />
                <span className={`text-red-500 text-xs mt-1 block ${shouldShowError("email") ? "" : "hidden"}`}>Valid email required</span>
              </div>
            </div>
            <div>
              <input required name="subject" value={formValues.subject} onChange={handleFieldChange} onBlur={handleFieldBlur} placeholder="Subject" className="w-full px-4 py-3 rounded-xl bg-background border border-border/50 focus:border-accent focus:outline-none transition-colors" />
              <span className={`text-red-500 text-xs mt-1 block ${shouldShowError("subject") ? "" : "hidden"}`}>Subject required</span>
            </div>
            <div>
              <textarea required name="message" value={formValues.message} onChange={handleFieldChange} onBlur={handleFieldBlur} placeholder="Message" rows={6} className="w-full px-4 py-3 rounded-xl bg-background border border-border/50 focus:border-accent focus:outline-none resize-none transition-colors" />
              <span className={`text-red-500 text-xs mt-1 block ${shouldShowError("message") ? "" : "hidden"}`}>Message required</span>
            </div>
            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-3 rounded-full bg-accent text-accent-foreground font-semibold hover:shadow-glow transition-shadow w-full sm:w-auto"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </PageShell>
  );
};

export default Contact;

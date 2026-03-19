import { useRef, useState } from "react";
import {
  Mail,
  Send,
  Loader2,
  CheckCircle,
  Github,
  Linkedin,
} from "lucide-react";
import emailjs from "@emailjs/browser";

const ContactSection = () => {
  const form = useRef();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle");
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    message: "",
  });

  const validate = () => {
    const errs = {
      name: "",
      email: "",
      message: "",
    };

    if (!name.trim()) errs.name = "Please enter your name";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = "Please enter a valid email";
    }

    if (!message.trim()) errs.message = "Please enter a message";

    setErrors(errs);

    return !errs.name && !errs.email && !errs.message;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    setStatus("sending");

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      )
      .then(() => {
        setStatus("sent");
        setName("");
        setEmail("");
        setMessage("");
        setErrors({
          name: "",
          email: "",
          message: "",
        });
      })
      .catch((error) => {
        console.log("FAILED...", error);
        setStatus("error");
      });
  };

  const inputClasses =
    "w-full rounded-lg border border-border bg-secondary/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-all duration-300";

  return (
    <section id="contact" className="relative py-24 px-6">
      <div className="container mx-auto max-w-xl">
        <div className="text-center mb-12">
          <p className="text-sm font-medium tracking-widest uppercase text-primary mb-2">
            Get In Touch
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">
            Contact Me
          </h2>
          <p className="text-muted-foreground mt-3 text-sm">
            Have a project in mind? Let's talk about it.
          </p>
        </div>

        <form ref={form} onSubmit={handleSubmit} className="space-y-5">
          <div>
            <input
              type="text"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className={inputClasses}
            />
            {errors.name && (
              <p className="text-xs text-destructive mt-1.5">{errors.name}</p>
            )}
          </div>

          <div>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className={inputClasses}
            />
            {errors.email && (
              <p className="text-xs text-destructive mt-1.5">{errors.email}</p>
            )}
          </div>

          <div>
            <textarea
              name="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              placeholder="Tell me about your project..."
              className={`${inputClasses} resize-none`}
            />
            {errors.message && (
              <p className="text-xs text-destructive mt-1.5">
                {errors.message}
              </p>
            )}
          </div>

          {status === "error" && (
            <p className="text-sm text-red-500">
              Failed to send message. Please try again.
            </p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 disabled:opacity-60"
          >
            {status === "sending" ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Sending...
              </>
            ) : status === "sent" ? (
              <>
                <CheckCircle size={16} />
                Message Sent!
              </>
            ) : (
              <>
                <Send size={16} />
                Send Message
              </>
            )}
          </button>
        </form>

        <div className="flex items-center justify-center gap-4 mt-10">
          <a
            href="mailto:nhlapob78@gmail.com"
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all duration-300"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>

          <a
            href="https://github.com/Banele78"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all duration-300"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>

          <a
            href="http://www.linkedin.com/in/banele-nhlapo-283bab241"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all duration-300"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

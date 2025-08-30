import { useState, useRef, useEffect } from "react";
import { toast } from "react-hot-toast";
import { Mail, Linkedin, Github, Copy, Check } from "lucide-react";
import { contact } from "../data";

export default function Contact() {
  const [c] = useState(contact);
  const [copied, setCopied] = useState({ email: false, linkedin: false, github: false });
  const timersRef = useRef({ email: null, linkedin: null, github: null });

  useEffect(() => {
    return () => {
      Object.values(timersRef.current).forEach((t) => t && clearTimeout(t));
    };
  }, []);

  const flashCopied = (key) => {
    setCopied((s) => ({ ...s, [key]: true }));
    if (timersRef.current[key]) clearTimeout(timersRef.current[key]);
    timersRef.current[key] = setTimeout(() => {
      setCopied((s) => ({ ...s, [key]: false }));
    }, 1200);
  };

  const copyToClipboard = async (text, key, label = "Copied!") => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    toast.success(label);
    flashCopied(key);
  };

  return (
    <div className="mx-auto max-w-md px-6 py-10">
      <h2 className="text-3xl font-bold mb-6 text-center">Contact</h2>
      <div className="space-y-4">

        {/* Email */}
        {c.email && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <a
              href={`mailto:${c.email}`}
              className="flex items-center gap-2 text-blue-600 hover:underline break-all"
            >
              <Mail size={18} /> {c.email}
            </a>
            <button
              onClick={() => copyToClipboard(c.email, "email", "Email copied!")}
              className="p-1 rounded hover:bg-black/5 dark:hover:bg-white/10"
              aria-label="Copy Email"
            >
              {copied.email ? <Check size={16} /> : <Copy size={16} />}
            </button>
          </div>
        )}

        {/* LinkedIn */}
        {c.linkedin && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <a
              href={c.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-blue-600 hover:underline break-all"
            >
              <Linkedin size={18} /> LinkedIn Profile
            </a>
            <button
              onClick={() => copyToClipboard(c.linkedin, "linkedin", "LinkedIn URL copied!")}
              className="p-1 rounded hover:bg-black/5 dark:hover:bg-white/10"
              aria-label="Copy LinkedIn"
            >
              {copied.linkedin ? <Check size={16} /> : <Copy size={16} />}
            </button>
          </div>
        )}

        {/* GitHub */}
        {c.github && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <a
              href={c.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-blue-600 hover:underline break-all"
            >
              <Github size={18} /> GitHub Profile
            </a>
            <button
              onClick={() => copyToClipboard(c.github, "github", "GitHub URL copied!")}
              className="p-1 rounded hover:bg-black/5 dark:hover:bg-white/10"
              aria-label="Copy GitHub"
            >
              {copied.github ? <Check size={16} /> : <Copy size={16} />}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

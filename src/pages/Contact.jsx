import { useState, useRef, useEffect } from "react";
import { toast } from "react-hot-toast";
import { Mail, Linkedin, Github, Copy, Check } from "lucide-react";
import { contact } from "../data";

export default function Contact() {
  const [c, setC] = useState(contact);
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
        {c.email && (
          <div className="flex items-center justify-between">
            <a href={`mailto:${c.email}`} className="flex items-center gap-2 text-blue-600 hover:underline">
              <Mail size={18} /> {c.email}
            </a>
            <button onClick={() => copyToClipboard(c.email, "email", "Email copied!")}
              className="ml-2 p-1 rounded hover:bg-black/5 dark:hover:bg-white/10">
              {copied.email ? <Check size={16} /> : <Copy size={16} />}
            </button>
          </div>
        )}

        {c.linkedin && (
          <div className="flex items-center justify-between">
            <a href={c.linkedin} target="_blank" rel="noreferrer"
              className="flex items-center gap-2 text-blue-600 hover:underline">
              <Linkedin size={18} /> LinkedIn Profile
            </a>
            <button onClick={() => copyToClipboard(c.linkedin, "linkedin", "LinkedIn URL copied!")}
              className="ml-2 p-1 rounded hover:bg-black/5 dark:hover:bg-white/10">
              {copied.linkedin ? <Check size={16} /> : <Copy size={16} />}
            </button>
          </div>
        )}

        {c.github && (
          <div className="flex items-center justify-between">
            <a href={c.github} target="_blank" rel="noreferrer"
              className="flex items-center gap-2 text-blue-600 hover:underline">
              <Github size={18} /> GitHub Profile
            </a>
            <button onClick={() => copyToClipboard(c.github, "github", "GitHub URL copied!")}
              className="ml-2 p-1 rounded hover:bg-black/5 dark:hover:bg-white/10">
              {copied.github ? <Check size={16} /> : <Copy size={16} />}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

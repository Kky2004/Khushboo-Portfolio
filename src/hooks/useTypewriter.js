import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

// Types and deletes each word in turn. Returns the first word, static,
// when the user prefers reduced motion.
export function useTypewriter(
  words,
  { typeSpeed = 70, deleteSpeed = 35, pause = 1800 } = {}
) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const word = words[index % words.length];

  useEffect(() => {
    if (reduce) return undefined;
    let timer;
    if (!deleting && length < word.length) {
      timer = setTimeout(() => setLength((l) => l + 1), typeSpeed);
    } else if (!deleting) {
      timer = setTimeout(() => setDeleting(true), pause);
    } else if (length > 0) {
      timer = setTimeout(() => setLength((l) => l - 1), deleteSpeed);
    } else {
      timer = setTimeout(() => {
        setDeleting(false);
        setIndex((i) => i + 1);
      }, 250);
    }
    return () => clearTimeout(timer);
  }, [reduce, deleting, length, word, typeSpeed, deleteSpeed, pause]);

  return reduce ? words[0] : word.slice(0, length);
}

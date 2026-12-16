// Smooth scrolling with Lenis: mouse wheel and trackpad glide instead of jumping in steps,
// and in-page links (#about, #projects…) glide too. Touch scrolling stays native, and it
// is off for visitors who ask for reduced motion.
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

export function smoothScroll() {
  new Lenis({
    autoRaf: true,
    lerp: 0.1, // lower = smoother and floatier
    anchors: true, // in-page links glide; Lenis already leaves room for the nav via scroll-padding-top
    allowNestedScroll: true, // scrollable boxes inside the page keep their own scrolling
    respectReducedMotion: true,
  });
}

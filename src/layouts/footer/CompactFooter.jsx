
import { For } from "solid-js";
import { currentYear } from "../../store";
const DEFAULT_LINKS = [
    { label: "Maison KANI", href: "/about" },
    { label: "Discretion", href: "/privacypol" },
    { label: "Legal", href: "/t&c" },
];
function CompactFooter(props) {

    const scrollToTop = () => {
        if (typeof window !== "undefined") {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    return (
        <footer class="relative z-20 w-full bg-[#08070d] border-t border-white/8 py-8 md:py-10 text-white antialiased">
            <div class="max-w-[1600px] mx-auto px-5 md:px-16 flex flex-col md:flex-row items-center justify-between gap-5">
                {/* Brand & Copyright */}
                <div class="flex flex-col sm:flex-row items-center gap-2.5 sm:gap-4">
                    <span class="font-['Syne',sans-serif] text-sm font-semibold uppercase tracking-[0.25em] text-white">
                        {props.brand ?? "KANI GROUP"}
                    </span>
                    <span class="hidden sm:inline-block text-white/20 select-none">|</span>
                    <span class="font-['Geist',sans-serif] text-[11px] font-semibold uppercase tracking-[0.22em] text-white/50">
                        {props.copyright ?? `© ${currentYear.year} KANI GROUP`}
                    </span>
                </div>

                {/* Navigation Links */}
                <nav
                    aria-label="Footer navigation"
                    class="flex flex-wrap items-center justify-center gap-6 md:gap-8"
                >
                    <For each={props.links ?? DEFAULT_LINKS}>
                        {(link) => (
                            <a
                                href={link.href}
                                class="font-['Geist',sans-serif] text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70 hover:text-[#7c66dc] transition-colors duration-200"
                            >
                                {link.label}
                            </a>
                        )}
                    </For>
                </nav>

                {/* Back to Top */}
                <button
                    type="button"
                    onClick={scrollToTop}
                    class="inline-flex items-center gap-2 font-['Geist',sans-serif] text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70 hover:text-[#7c66dc] transition-colors duration-200 cursor-pointer group"
                >
                    <span>Back to Top</span>
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="w-3.5 h-3.5 text-[#7c66dc] group-hover:-translate-y-0.5 transition-transform duration-200"
                    >
                        <path d="M12 19V5" />
                        <path d="m5 12 7-7 7 7" />
                    </svg>
                </button>
            </div>
        </footer>

    );
}
export default CompactFooter;
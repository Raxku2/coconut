import { PageSEO } from "../../components/PageSEO";
import { SEO_PAGES } from "../../config/seo";
import { onSettled } from "solid-js";

function Notfound() {
    let sectionRef;

    onSettled(() => {
        sectionRef?.focus({ preventScroll: true });
    });

    return (
        <main class="relative z-10 flex min-h-dvh w-full flex-1 flex-col items-center justify-center overflow-x-hidden overflow-y-auto bg-transparent px-4 py-12 font-['Geist',sans-serif] text-on-surface antialiased  select-text sm:px-6 md:px-16 md:py-16">
            <PageSEO {...SEO_PAGES.notFound} />


            <div
                aria-hidden="true"
                class="pointer-events-none absolute inset-0 "
            >
                <div class="absolute inset-0 m-auto h-112 w-md max-w-[92vw] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(124,102,220,0.16)_0%,rgba(124,102,220,0.05)_40%,rgba(20,18,25,0)_72%)] sm:h-144 sm:w-xl md:h-168 md:w-2xl" />
            </div>

            <section
                ref={sectionRef}
                tabindex="-1"
                aria-labelledby="private-space-heading"
                class="relative z-10 mx-auto my-auto flex w-full max-w-2xl shrink-0 flex-col items-center rounded-lg px-2 py-4 text-center outline-none "
            >
                <p class="mb-5 text-[10px] leading-4 font-semibold tracking-[0.22em] text-primary uppercase sm:mb-6 sm:text-[11px]">
                    La Maison KANI
                </p>

                <h1
                    id="private-space-heading"
                    class="mb-3 font-['Syne',sans-serif] text-[28px] leading-[1.2] font-semibold tracking-[-0.01em] text-on-surface sm:text-[36px] sm:leading-11 md:text-[48px] md:leading-14 md:tracking-[-0.02em]"
                >
                    This space is currently private.
                </h1>

                <p class="mb-8 max-w-md text-base leading-7 text-on-surface-variant sm:mb-10 sm:text-lg">
                    Allow us to escort you back to the house.
                </p>

                <div class="flex w-full flex-col items-center gap-5 sm:w-auto sm:gap-6">
                    <a
                        href="/"
                        class="inline-flex w-full max-w-xs items-center justify-center rounded-xs bg-primary-container px-8 py-3 text-xs leading-4 font-medium tracking-[0.08em] text-[#2b0087] shadow-[0_0_0_1px_rgba(255,255,255,0.18)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary hover:shadow-[0_0_28px_rgba(148,127,246,0.42),0_0_0_1px_rgba(255,255,255,0.32)] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container-lowest focus-visible:outline-none active:scale-95 sm:w-auto sm:px-10"
                    >
                        Return to La Maison
                    </a>

                    <a
                        href="mailto:care@kanigroup.top"
                        class="rounded-sm border-b border-[#484553]/50 pb-1 text-[11px] leading-4 font-semibold tracking-[0.22em] text-on-surface-variant uppercase transition-all duration-200 hover:border-primary hover:text-primary focus-visible:ring-1 focus-visible:ring-primary/60 focus-visible:outline-none active:scale-95"
                    >
                        Concierge Privé
                    </a>
                </div>
            </section>
        </main>
    );
}
export default Notfound;
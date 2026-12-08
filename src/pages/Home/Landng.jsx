import { createMemo, For, Show } from "solid-js";
import { Marque_1, Marque_2 } from "../../components";
import Pillers from "../../layouts/band_cads/Pillers";
import { CompactFooter, InquirySection } from "../../layouts/ndex";
import { PageSEO } from "../../components/PageSEO";
import { ikOptimize, SEO_PAGES } from "../../config/seo";
import { divisionCards } from "../../store";



function Landng() {
    let DivisionRef;
    let PetitionRef;

    const divisionsSchema = createMemo(() => ({
        "@type": "ItemList",
        name: "KANI Group — Les Maisons",
        itemListElement: divisionCards.map((card, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: card.title,
            description: `${card.desc_primary}. ${card.desc_secondary}`,
            url: card.btn_url,
            image: ikOptimize(card.thumbnal, "w-1200,f-auto,q-85"),
        })),
    }));
    return (

        <>
            <PageSEO {...SEO_PAGES.home} extraSchema={[divisionsSchema()]} />

            <Marque_2 />
            {/* Main Content */}
            <main class="relative z-10 w-full bg-transparent min-h-screen *:first:mt-0! *:last:mb-0!">
                <div class="flex flex-col w-full text-on-surface">


                    {/* HERO SECTION */}
                    <section class="relative w-full min-h-dvh lg:h-dvh overflow-hidden bg-surface-container-lowest flex flex-col">

                        <div class="absolute -top-40 left-1/2 -translate-x-1/2 w-212.5 h-112.5 bg-secondary-container/20 blur-[130px] rounded-full pointer-events-none" />
                        <div class="absolute top-1/3 -right-48 w-125 h-125 bg-primary-container/10 blur-[140px] rounded-full pointer-events-none" />

                        <div class="w-full max-w-[1600px] mx-auto px-5 md:px-16 pt-12 md:pt-20 pb-12 md:pb-20 relative z-10 flex-1 flex flex-col">
                            {/* Top Meta Header */}
                            <div class="flex flex-wrap items-center justify-between gap-3 mb-10">
                                <div class="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-surface-container-low/0 backdrop-blur-md shadow-sm">
                                    <p class="text-[11px]/4 font-semibold uppercase text-on-surface-variant tracking-[0.24em]">
                                        MAISON KANI GROUP • EST. MMXXVI
                                    </p >
                                </div>
                                <div class="hidden sm:flex items-center gap-6 text-on-surface-variant text-[11px]/4 font-semibold uppercase tracking-widest">
                                    <For each={["SAVOIR-FAIRE", "VANGUARDIA", "MAESTRÍA", "PRÉCISION"]}>
                                        {(tag, index) => (
                                            <>
                                                <Show when={index() > 0}>
                                                    <span>•</span>
                                                </Show>
                                                <span class="hover:text-primary cursor-default">{tag}</span>
                                            </>
                                        )}
                                    </For>
                                </div>
                            </div>

                            {/* Hero Statement Grid */}
                            <div class="grid grid-cols-1 grid-rows-[auto_1fr] lg:grid-cols-12 gap-8 flex-1 lg:grid-rows-1">

                                <div class="lg:col-span-8 flex flex-col gap-6 self-start">
                                    <h1 class="font-display text-2xl text-wrap md:text-[80px] uppercase tracking-tight text-on-surface font-extrabold leading-none">
                                        The Architecture of{" "}
                                        <span class="text-transparent bg-clip-text bg-linear-to-r from-on-surface via-primary to-secondary-container">
                                            Haute Maîtrise.
                                        </span>
                                    </h1>
                                </div>

                                <div class="lg:col-span-4 flex flex-col gap-6 self-end">
                                    <p class="text-lg/7 text-on-surface-variant leading-relaxed">
                                        KANI Group is not a conventional enterprise. it is a modern
                                        maison of enduring distinction. Uniting five independent
                                        houses across luxury courier logistics, haute apparel,
                                        vanguard IT & coding mastery, bespoke IoT electronics, and
                                        contemporary decorative art.
                                    </p>
                                    <div class="flex flex-wrap items-center gap-3 pt-2">
                                        <button
                                            class="px-6 py-3 rounded-xl bg-surface-container text-on-surface text-[11px]/4 font-semibold tracking-[0.22em] uppercase hover:bg-secondary-container shadow-[0_0_28px_rgba(124,102,220,0.28)] flex items-center gap-2 group hover:cursor-pointer"
                                            onClick={() => {
                                                DivisionRef?.scrollIntoView({
                                                    behavior: 'smooth', block: 'start'
                                                });
                                                DivisionRef?.focus({ preventScroll: true });
                                            }}
                                        >
                                            <span>Explore Les Maisons</span>
                                            <span class="material-symbols-outlined text-[16px] text-primary">
                                                arrow_forward
                                            </span>
                                        </button>
                                        <button
                                            class="px-6 py-3 rounded-xl bg-surface-container-low text-on-surface-variant text-[11px]/4 font-semibold tracking-[0.22em] uppercase hover:text-on-surface flex items-center gap-1.5 hover:cursor-pointer"
                                            onClick={() => {
                                                PetitionRef?.scrollIntoView({
                                                    behavior: 'smooth', block: 'start'
                                                });
                                                PetitionRef?.focus({ preventScroll: true });
                                            }}
                                        >
                                            <span>Concierge Privé</span>
                                            <span class="material-symbols-outlined text-[16px]">
                                                north_east
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </section>

                    {/* DIVISIONS PORTFOLIO (Editorial Bento Grid) */}
                    <section class="w-full bg-surface py-16 relative scroll-defer" id="divisions" ref={DivisionRef}>
                        <div class="max-w-[1600px] mx-auto px-5 md:px-16">
                            {/* Section Header */}
                            <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
                                <div class="flex flex-col gap-1.5 max-w-2xl">
                                    <div class="inline-flex items-center gap-2 text-[11px]/4 font-semibold text-primary tracking-[0.28em] uppercase">
                                        <span>LES MAISONS DU GROUPE</span>
                                        <span>//</span>
                                        <span>FIVE DISTINCT PILLARS</span>
                                    </div>
                                    <h2 class="font-display text-5xl/14 font-semibold uppercase text-on-surface tracking-tight">
                                        Maestría Across Commerce, Code, Craft & Culture.
                                    </h2>
                                </div>
                                <p class="text-[15px]/6 tracking-[0.01em] text-on-surface-variant max-w-md">
                                    Every house within KANI Group operates with obsessive
                                    precision, uniting timeless European minimalism with
                                    bleeding edge engineering and modern artistic vision.
                                </p>
                            </div>

                            <Pillers />


                        </div>
                    </section>

                    <Marque_1 />

                    {/* PHILOSOPHY & GOVERNANCE SECTION */}
                    <section class="w-full bg-surface-container-lowest py-16 relative overflow-hidden">
                        <div class="max-w-[1600px] mx-auto px-5 md:px-16 relative z-10">
                            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
                                <div class="lg:col-span-5 flex flex-col gap-1.5">
                                    <span class="text-[11px]/4 font-semibold uppercase tracking-[0.26em] text-primary">
                                        LA PHILOSOPHIE KANI
                                    </span>
                                    <h2 class="font-display text-5xl/14 font-semibold tracking-[-0.02em] uppercase text-on-surface">
                                        The Canons of Maestría
                                    </h2>
                                </div>
                                <div class="lg:col-span-7">
                                    <p class="text-lg/7 text-on-surface-variant leading-relaxed">
                                        True luxury is never loud, it is felt in the drape of a
                                        garment, the elegance of clean architecture, the certainty
                                        of a white glove delivery, and the presence of original
                                        modern art.
                                    </p>
                                </div>
                            </div>

                            {/* 3-Column Philosophical Tenets Grid */}
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {/* Pillar 1 */}
                                <div class="p-10 rounded-lg bg-surface-container-low shadow-md flex flex-col gap-6 hover:bg-surface-container">
                                    <div class="w-12 h-12 rounded-sm bg-surface-container-highest flex items-center justify-center text-primary">
                                        <span class="material-symbols-outlined text-[28px]">
                                            lock
                                        </span>
                                    </div>
                                    <div class="flex flex-col gap-1.5">
                                        <span class="text-[11px]/4 font-semibold text-primary tracking-widest uppercase">
                                            CANON 01
                                        </span>
                                        <h3 class="font-display text-2xl/8 font-medium uppercase text-on-surface">
                                            Savoir Faire & Craft
                                        </h3>
                                        <p class="text-[15px]/6 tracking-[0.01em] text-on-surface-variant leading-relaxed">
                                            Whether assembling a bespoke IoT module, tailoring a MACHA
                                            silhouette, or sculpting a decorative centerpiece, every
                                            creation is executed with artisanal discipline.
                                        </p>
                                    </div>
                                    <div class="pt-3 text-[11px]/4 font-semibold text-on-surface-variant/80 tracking-wider">
                                        STANDARD: ZERO COMPROMISE
                                    </div>
                                </div>

                                {/* Pillar 2 */}
                                <div class="p-10 rounded-lg bg-surface-container-low shadow-md flex flex-col gap-6 hover:bg-surface-container">
                                    <div class="w-12 h-12 rounded-sm bg-surface-container-highest flex items-center justify-center text-primary">
                                        <span class="material-symbols-outlined text-[28px]">
                                            hourglass_top
                                        </span>
                                    </div>
                                    <div class="flex flex-col gap-1.5">
                                        <span class="text-[11px]/4 font-semibold text-primary tracking-widest uppercase">
                                            CANON 02
                                        </span>
                                        <h3 class="font-display text-2xl/8 font-medium uppercase text-on-surface">
                                            Vanguardia Técnica
                                        </h3>
                                        <p class="text-[15px]/6 tracking-[0.01em] text-on-surface-variant leading-relaxed">
                                            We build on bleeding edge software stacks, embedded
                                            hardware intelligence, and streamlined
                                            logistics positioning our clients and coding fellows years
                                            ahead of the market.
                                        </p>
                                    </div>
                                    <div class="pt-3 text-[11px]/4 font-semibold text-on-surface-variant/80 tracking-wider">
                                        ETHOS: FUTURE FORWARD
                                    </div>
                                </div>

                                {/* Pillar 3 */}
                                <div class="p-10 rounded-lg bg-surface-container-low shadow-md flex flex-col gap-6 hover:bg-surface-container">
                                    <div class="w-12 h-12 rounded-sm bg-surface-container-highest flex items-center justify-center text-primary">
                                        <span class="material-symbols-outlined text-[28px]">
                                            auto_awesome
                                        </span>
                                    </div>
                                    <div class="flex flex-col gap-1.5">
                                        <span class="text-[11px]/4 font-semibold text-primary tracking-widest uppercase">
                                            CANON 03
                                        </span>
                                        <h3 class="font-display text-2xl/8 font-medium uppercase text-on-surface">
                                            Estética & Distinción
                                        </h3>
                                        <p class="text-[15px]/6 tracking-[0.01em] text-on-surface-variant leading-relaxed">
                                            Where rigorous engineering meets high fashion sensibility.
                                            Every interface, garment, parcel, and artwork bears the
                                            unmistakable signature of KANI minimalism.
                                        </p>
                                    </div>
                                    <div class="pt-3 text-[11px]/4 font-semibold text-on-surface-variant/80 tracking-wider">
                                        SIGNATURE: HAUTE MINIMALISM
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <InquirySection ref={PetitionRef} />


                </div>
            </main>
            <CompactFooter />

        </>
    );
}
export default Landng;
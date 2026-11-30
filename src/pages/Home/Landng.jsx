import { createSignal, For, Show } from "solid-js";
import { Marque_1, Marque_2 } from "../../components";
import Pillers from "../../layouts/band_cads/Pillers";


function Landng() {

    const [patron, setPatron] = createSignal("");
    const [contact, setContact] = createSignal("");
    const [submitted, setSubmitted] = createSignal(false);

    let DivisionRef;
    let PetitionRef;

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };
    return (

        <>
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
                                <div class="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-surface-container-low/80 backdrop-blur-md shadow-sm">
                                    <span class="w-1.5 h-1.5 rounded-full bg-primary" />
                                    <span class="text-[11px]/4 font-semibold uppercase text-on-surface-variant tracking-[0.24em]">
                                        MAISON KANI GROUP • EST. MMXXIV
                                    </span>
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
                            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:flex-1 lg:grid-rows-1">
                                <div class="lg:col-span-8 flex flex-col gap-6 lg:self-start">
                                    <h1 class="font-display text-2xl text-wrap md:text-[80px] uppercase tracking-tight text-on-surface font-extrabold leading-none">
                                        The Architecture of{" "}
                                        <span class="text-transparent bg-clip-text bg-linear-to-r from-on-surface via-primary to-secondary-container">
                                            Haute Maestría.
                                        </span>
                                    </h1>
                                </div>

                                <div class="lg:col-span-4 flex flex-col gap-6 lg:self-end">
                                    <p class="text-lg/7 text-on-surface-variant leading-relaxed">
                                        KANI Group is not a conventional enterprise; it is a modern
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
                                    precision—uniting timeless European minimalism with
                                    bleeding-edge engineering and modern artistic vision.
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
                                        True luxury is never loud—it is felt in the drape of a
                                        garment, the elegance of clean architecture, the certainty
                                        of a white-glove delivery, and the presence of original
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
                                            Savoir-Faire & Craft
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
                                            We build on bleeding-edge software stacks, embedded
                                            hardware intelligence, and streamlined
                                            logistics—positioning our clients and coding fellows years
                                            ahead of the market.
                                        </p>
                                    </div>
                                    <div class="pt-3 text-[11px]/4 font-semibold text-on-surface-variant/80 tracking-wider">
                                        ETHOS: FUTURE-FORWARD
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
                                            Where rigorous engineering meets high-fashion sensibility.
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

                    {/* DIRECT PRIVATE INQUIRY & ACCESS SECTION */}
                    <section class="w-full bg-surface py-16 relative" id="petition" ref={PetitionRef}>
                        <div class="max-w-300 mx-auto px-5 md:px-16">
                            <div class="p-10 md:p-16 rounded-lg bg-surface-container-low shadow-2xl relative overflow-hidden">
                                <div class="absolute top-0 right-0 w-96 h-96 bg-primary-container/15 rounded-full blur-3xl pointer-events-none" />

                                <div class="relative z-10 flex flex-col gap-10">
                                    <div class="flex flex-col gap-1.5">
                                        <div class="flex items-center gap-2">
                                            <span class="w-2 h-2 rounded-full bg-primary" />
                                            <span class="text-[11px]/4 font-semibold uppercase tracking-[0.24em] text-primary">
                                                CONCIERGE PRIVÉ • DIRECT ACCESS
                                            </span>
                                        </div>
                                        <h2 class="font-display text-[32px]/10 md:text-5xl/14 font-semibold uppercase text-on-surface tracking-tight">
                                            Commission a Maison, Project, or Private Consultation.
                                        </h2>
                                        <p class="text-lg/7 text-on-surface-variant max-w-2xl">
                                            Connect directly with KANI Group for priority KANI Parcel
                                            logistics, MACHA private releases, KANI Code Studio IT &
                                            mentorship, custom KANI Tech hardware, or KANI Art Studio
                                            commissions.
                                        </p>
                                    </div>

                                    {/* Minimalist Private Inquiry Form */}
                                    <form
                                        class="grid grid-cols-1 md:grid-cols-12 gap-6 items-end"
                                        onSubmit={handleSubmit}
                                    >
                                        <div class="md:col-span-4 flex flex-col gap-1.5">
                                            <label class="text-[11px]/4 font-semibold uppercase text-on-surface-variant tracking-wider">
                                                Patron / Organization
                                            </label>
                                            <input
                                                class="w-full px-6 py-3 rounded-sm bg-surface-container-lowest text-on-surface text-[15px]/6 placeholder:text-on-surface-variant/40 focus:outline-none focus:bg-surface-container"
                                                onInput={(e) => setPatron(e.currentTarget.value)}
                                                placeholder="e.g. Atelier Laurent or Your Name"
                                                required
                                                type="text"
                                                value={patron()}
                                            />
                                        </div>
                                        <div class="md:col-span-5 flex flex-col gap-1.5">
                                            <label class="text-[11px]/4 font-semibold uppercase text-on-surface-variant tracking-wider">
                                                Direct Contact & Division of Interest
                                            </label>
                                            <input
                                                class="w-full px-6 py-3 rounded-sm bg-surface-container-lowest text-on-surface text-[15px]/6 placeholder:text-on-surface-variant/40 focus:outline-none focus:bg-surface-container"
                                                onInput={(e) => setContact(e.currentTarget.value)}
                                                placeholder="concierge@domain.com — KANI Code Studio"
                                                required
                                                type="text"
                                                value={contact()}
                                            />
                                        </div>
                                        <div class="md:col-span-3 flex">
                                            <button
                                                class="w-full py-3.5 px-6 rounded-sm bg-primary text-on-primary text-[11px]/4 font-semibold uppercase tracking-widest hover:bg-primary-container shadow-[0_0_24px_rgba(124,102,220,0.35)] flex items-center justify-center gap-2 cursor-pointer"
                                                type="submit"
                                            >
                                                <span>Request Access</span>
                                                <span class="material-symbols-outlined text-[16px]">
                                                    verified
                                                </span>
                                            </button>
                                        </div>
                                    </form>

                                    {/* Reactive Confirmation Notice */}
                                    <Show when={submitted()}>
                                        <div class="p-6 rounded-sm bg-surface-container-lowest flex items-center gap-3">
                                            <span class="material-symbols-outlined text-primary text-[24px]">
                                                verified_user
                                            </span>
                                            <div class="flex flex-col">
                                                <span class="text-[11px]/4 font-semibold text-primary tracking-widest uppercase">
                                                    INQUIRY REGISTERED • REF #KANI-2026
                                                </span>
                                                <span class="text-[13px]/5 tracking-[0.02em] text-on-surface-variant">
                                                    Thank you. A dedicated KANI Group concierge will
                                                    respond to your channel with discretion shortly.
                                                </span>
                                            </div>
                                        </div>
                                    </Show>

                                    {/* Trust Badges Strip */}
                                    <div class="flex flex-wrap items-center justify-between gap-3 pt-3 text-[11px]/4 font-semibold text-on-surface-variant/70 tracking-widest">
                                        <div class="flex items-center gap-2">
                                            <span class="material-symbols-outlined text-[16px] text-primary">
                                                vpn_key
                                            </span>
                                            <span>DISCREET CLIENT PROTOCOL</span>
                                        </div>
                                        <div class="flex items-center gap-2">
                                            <span class="material-symbols-outlined text-[16px] text-primary">
                                                account_balance
                                            </span>
                                            <span>REGISTERED COMMERCIAL GROUP</span>
                                        </div>
                                        <div class="flex items-center gap-2">
                                            <span class="material-symbols-outlined text-[16px] text-primary">
                                                verified
                                            </span>
                                            <span>BESPOKE END-TO-END EXECUTION</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </main>

        </>
    );
}
export default Landng;
import { currentYear } from "../../store";

function LeargeFooter_1() {
    return (
        <footer class="relative z-20 w-full bg-surface-container-lowest py-16">
            <div class="max-w-[1600px] mx-auto px-5 md:px-16 flex flex-col gap-16">
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 items-start">

                    {/* =========================================================
                        COLUMN 1-2: BRAND SIGNATURE & HOUSE STATEMENT
                        - Logo links to the root landing page ("/") via <a> for
                          SPA navigation and better SEO/accessibility than <button>.
                       ========================================================= */}
                    <div class="lg:col-span-2 flex flex-col gap-3">
                        <a
                            href="/"
                            class="inline-flex items-center gap-3 w-fit cursor-pointer select-none"
                        >
                            <img
                                alt="KANI Group Monogram"
                                class="h-8 w-auto object-contain"
                                src="/KANI.svg"
                            />
                            <span class="font-display text-2xl/8 font-medium uppercase tracking-wider text-on-surface">
                                KANI GROUP
                            </span>
                        </a>

                        {/* Core positioning statement covering all five houses */}
                        <p class="text-[13px]/5 tracking-[0.02em] text-on-surface-variant max-w-sm">
                            An independent house uniting priority logistics, luxury
                            apparel, bespoke software engineering, custom IoT hardware,
                            and contemporary decorative art.
                        </p>

                        {/* House hallmark */}
                        <div class="flex items-center gap-1.5 text-[11px]/4 font-semibold text-primary tracking-widest">
                            <span>MAISON KANI • FIVE PILLARS</span>
                        </div>
                    </div>

                    {/* =========================================================
                        COLUMN 3: LES MAISONS (SUBDOMAIN LINKS)
                        - External links to each of the 5 KANI Group divisions.
                        - Standard <a> tags are used for cross-subdomain navigation.
                       ========================================================= */}
                    <div class="flex flex-col gap-2">
                        <span class="text-[11px]/4 font-semibold uppercase text-on-surface tracking-widest">
                            Les Maisons
                        </span>
                        <div class="flex flex-col gap-1.5 text-[13px]/5 tracking-[0.02em] text-on-surface-variant">
                            <a
                                class="hover:text-primary transition-colors"
                                href="https://parcel.kanigroup.top"
                                rel="noopener noreferrer"
                                target="_blank"
                            >
                                KANI Parcel
                            </a>
                            <a
                                class="hover:text-primary transition-colors"
                                href="https://macha.kanigroup.top"
                                rel="noopener noreferrer"
                                target="_blank"
                            >
                                MACHA
                            </a>
                            <a
                                class="hover:text-primary transition-colors"
                                href="https://code.kanigroup.top"
                                rel="noopener noreferrer"
                                target="_blank"
                            >
                                KANI Code Studio
                            </a>
                            <a
                                class="hover:text-primary transition-colors"
                                href="https://tech.kanigroup.top"
                                rel="noopener noreferrer"
                                target="_blank"
                            >
                                KANI Tech
                            </a>
                            <a
                                class="hover:text-primary transition-colors"
                                href="https://art.kanigroup.top"
                                rel="noopener noreferrer"
                                target="_blank"
                            >
                                KANI Art Studio
                            </a>
                        </div>
                    </div>

                    {/* =========================================================
                        COLUMN 4: LA MAISON (HOUSE & CONCIERGE)
                        - Internal SPA routes use <a> from @solidjs/router.
                        - Direct concierge email and data portal use <a>.
                       ========================================================= */}
                    <div class="flex flex-col gap-2">
                        <span class="text-[11px]/4 font-semibold uppercase text-on-surface tracking-widest">
                            La Maison
                        </span>
                        <div class="flex flex-col gap-1.5 text-[13px]/5 tracking-[0.02em] text-on-surface-variant">
                            {/* About page (Philosophy & MSME Registry) */}
                            <a class="hover:text-primary transition-colors" href="/about">
                                The House
                            </a>

                            {/* Direct inquiry anchor on landing page (update if moved to a dedicated /contact route) */}
                            {/* <a class="hover:text-primary transition-colors" href="/#petition">
                                Concierge Privé
                            </a> */}

                            {/* Direct client care email */}
                            <a
                                class="hover:text-primary transition-colors"
                                href="mailto:care@kanigroup.top"
                            >
                                care@kanigroup.top
                            </a>

                            {/* DPDP Act data access & deletion portal */}
                            {/* <a
                                class="hover:text-primary transition-colors"
                                href="https://mydata.kanigroup.top"
                                rel="noopener noreferrer"
                                target="_blank"
                            >
                                Client Data Portal
                            </a> */}
                        </div>
                    </div>

                    {/* =========================================================
                        COLUMN 5: CHARTER & LEGAL (COMPLIANCE ROUTES)
                        - Leading slashes ("/") prevent broken relative paths on
                          nested routes. Match these paths to your Router setup.
                       ========================================================= */}
                    <div class="flex flex-col gap-2">
                        <span class="text-[11px]/4 font-semibold uppercase text-on-surface tracking-widest">
                            Charter
                        </span>
                        <div class="flex flex-col gap-1.5 text-[13px]/5 tracking-[0.02em] text-on-surface-variant">
                            {/* Terms & Conditions route */}
                            <a class="hover:text-primary transition-colors" href="/t&c">
                                Terms &amp; Conditions
                            </a>

                            {/* Privacy Policy route */}
                            <a class="hover:text-primary transition-colors" href="/privacypol">
                                Privacy Policy
                            </a>

                            {/* Refund, Return & Cancellation Policy route */}
                            <a class="hover:text-primary transition-colors" href="/refundpol">
                                Returns &amp; Refunds
                            </a>
                        </div>
                    </div>
                </div>

                {/* =============================================================
                    BOTTOM BAR: HOUSE CHARTER & COPYRIGHT
                    - Unifies all five brands under KANI Group and renders the
                      reactive year from your store.
                   ============================================================= */}
                <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pt-6">
                    <p class="text-xs/4 font-medium tracking-[0.08em] text-on-surface-variant/70 max-w-3xl leading-relaxed">
                        KANI GROUP CHARTER: KANI Parcel, MACHA, KANI Code Studio, KANI
                        Tech, and KANI Art Studio operate under the unified creative
                        direction, engineering standard, and registered stewardship of
                        KANI Group.
                    </p>
                    <div class="flex flex-col md:items-end gap-1.5 shrink-0">
                        <span class="text-[11px]/4 font-semibold tracking-[0.22em] text-on-surface-variant">
                            © {currentYear.year} KANI GROUP. ALL RIGHTS RESERVED.
                        </span>
                        <span class="text-[11px]/4 font-semibold text-primary tracking-widest">
                            CRAFTED WITH PRÉCISION &amp; MAÎTRISE
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default LeargeFooter_1;
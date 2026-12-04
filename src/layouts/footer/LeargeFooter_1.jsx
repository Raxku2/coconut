import { useNavigate } from "@solidjs/router";
import { currentYear } from "../../store";

function LeargeFooter_1() {

    const navigate = useNavigate();

    return (
        < footer class="relative z-20 w-full bg-surface-container-lowest py-16" >
            <div class="max-w-[1600px] mx-auto px-5 md:px-16 flex flex-col gap-16">
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 items-start">
                    <div class="lg:col-span-2 flex flex-col gap-3">
                        <button class="flex items-center gap-3 cursor-pointer select-none "
                            onClick={() => navigate('/')}
                        >
                            <img
                                alt="KANI Logo"
                                class="h-8 w-auto object-contain"
                                src="/KANI.svg"
                            />
                            <span class="font-display text-2xl/8 font-medium uppercase tracking-wider text-on-surface">
                                KANI GROUP
                            </span>
                        </button>
                        <p class="text-[13px]/5 tracking-[0.02em] text-on-surface-variant max-w-sm">
                            A multidisciplinary maison uniting luxury courier logistics,
                            haute apparel, vanguard IT & coding education, bespoke IoT
                            hardware, and contemporary decorative art.
                        </p>
                        <div class="flex items-center gap-1.5 text-[11px]/4 font-semibold text-primary tracking-widest">
                            <span>MAISON KANI • FIVE PILLARS</span>
                        </div>
                    </div>

                    <div class="flex flex-col gap-1.5">
                        <span class="text-[11px]/4 font-semibold uppercase text-on-surface tracking-widest">
                            Les Maisons
                        </span>
                        <div class="flex flex-col gap-1.5 text-[13px]/5 tracking-[0.02em] text-on-surface-variant">
                            <span>KANI Parcel • Express Courier</span>
                            <span>MACHA • Luxury Apparel</span>
                            <span>KANI Code Studio • IT & Academy</span>
                            <span>KANI Tech • Custom IoT</span>
                            <span>KANI Art Studio • Modern Décor</span>
                        </div>
                    </div>

                    <div class="flex flex-col gap-1.5">
                        <span class="text-[11px]/4 font-semibold uppercase text-on-surface tracking-widest">
                            Atelier
                        </span>
                        <div class="flex flex-col gap-1.5 text-[13px]/5 tracking-[0.02em] text-on-surface-variant">
                            <a class="hover:text-primary" href="#">
                                Priority Dispatch
                            </a>
                            <a class="hover:text-primary" href="#">
                                Private Apparel Drops
                            </a>
                            <a class="hover:text-primary" href="#">
                                Software & Mentorship
                            </a>
                            <a class="hover:text-primary" href="#">
                                Art Commissions
                            </a>
                        </div>
                    </div>

                    <div class="flex flex-col gap-1.5">
                        <span class="text-[11px]/4 font-semibold uppercase text-on-surface tracking-widest">
                            Maison
                        </span>
                        <div class="flex flex-col gap-1.5 text-[13px]/5 tracking-[0.02em] text-on-surface-variant">
                            <a class="hover:text-primary" href="/about">
                                La Philosophie
                            </a>
                            <a class="hover:text-primary" href="#petition">
                                Concierge Privé
                            </a>
                            <a class="hover:text-primary" href="/t&c">
                                Terms of Service
                            </a>
                            <a class="hover:text-primary" href="privacypol">
                                Privacy Protocol
                            </a>
                            <a class="hover:text-primary" href="refundpol">
                                Refund Protocol
                            </a>
                        </div>
                    </div>
                </div>

                <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pt-6">
                    <p class="text-xs/4 font-medium tracking-[0.08em] text-on-surface-variant/70 max-w-3xl leading-relaxed">
                        KANI GROUP CHARTER: KANI Parcel, MACHA, KANI Code Studio, KANI
                        Tech, and KANI Art Studio operate under the unified creative
                        direction, engineering standard, and brand stewardship of KANI
                        Group.
                    </p>
                    <div class="flex flex-col md:items-end gap-1.5 shrink-0">
                        <span class="text-[11px]/4 font-semibold tracking-[0.22em] text-on-surface-variant">
                            © MMXXVI–{currentYear.year} KANI GROUP. ALL RIGHTS RESERVED.
                        </span>
                        <span class="text-[11px]/4 font-semibold text-primary tracking-widest">
                            CRAFTED WITH PRÉCISION & MAESTRÍA
                        </span>
                    </div>
                </div>
            </div>
        </footer >
    );
}
export default LeargeFooter_1;
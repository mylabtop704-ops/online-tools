import { useTranslations } from "next-intl";

export function HeroVisual() {
    const t = useTranslations("heroVisual");

    return (
        <div className="relative hidden h-[480px] lg:block">
            {/* Card 1: QR */}
            <div className="absolute left-5 top-0 w-[250px] -rotate-3 rounded-[22px] bg-white p-5 text-navy-deep shadow-2xl">
                <div className="mb-3.5 text-[15px] font-extrabold">{t("qrTitle")}</div>
                <div className="flex justify-center rounded-2xl bg-peach p-4">
                    <svg
                        viewBox="0 0 21 21"
                        width="126"
                        height="126"
                        shapeRendering="crispEdges"
                        aria-hidden="true"
                    >
                        <path fill="#1e1b4b" d="M0 0h7v7H0zM14 0h7v7h-7zM0 14h7v7H0z" />
                        <path fill="#fff" d="M1 1h5v5H1zM15 1h5v5h-5zM1 15h5v5H1z" />
                        <path
                            fill="#1e1b4b"
                            d="M2 2h3v3H2zM16 2h3v3h-3zM2 16h3v3H2zM9 0h2v2H9zM9 4h3v2H9zM8 8h2v2H8zM12 8h3v2h-3zM16 9h2v2h-2zM19 8h2v3h-2zM9 11h2v3H9zM13 12h3v2h-3zM17 13h4v2h-4zM8 16h3v2H8zM12 16h2v4h-2zM16 17h2v3h-2zM19 18h2v3h-2zM9 19h2v2H9z"
                        />
                    </svg>
                </div>
                <div className="mt-3.5 flex h-10 items-center justify-center rounded-[10px] bg-navy text-[15px] font-bold text-coral">
                    {t("download")}
                </div>
            </div>

            {/* Card 2: Resize */}
            <div className="absolute right-2.5 top-[150px] w-[270px] rotate-[2.5deg] rounded-[22px] bg-coral p-5 text-navy shadow-2xl">
                <div className="mb-3.5 text-[15px] font-extrabold">{t("resizeTitle")}</div>
                <div dir="ltr" className="flex justify-between text-sm font-bold">
                    <span>1920×1080</span>
                    <span>→</span>
                    <span>800×450</span>
                </div>
                <div className="relative my-4 h-2 rounded bg-navy/20">
                    <span className="absolute inset-y-0 start-0 w-[55%] rounded bg-navy" />
                </div>
                <div className="text-[13px] font-semibold">{t("sizeSaved")}</div>
            </div>

            {/* Card 3: HEIC to JPG */}
            <div
                dir="ltr"
                className="absolute bottom-2.5 left-14 flex items-center gap-2.5 rounded-full bg-white px-5 py-3 font-extrabold text-navy-deep shadow-2xl"
            >
                <span className="rounded-lg bg-cream px-2.5 py-1 text-[13px] font-bold text-navy">
                    HEIC
                </span>
                →
                <span className="rounded-lg bg-navy px-2.5 py-1 text-[13px] font-bold text-coral">
                    JPG
                </span>
            </div>
        </div>
    );
}
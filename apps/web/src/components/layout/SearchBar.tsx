"use client";


import { useState } from "react";
import { useTranslations } from "next-intl";

const categories = ["all", "images", "files", "qr"];

export function SearchBar() {
    const t = useTranslations("search");
    const [active, setActive] = useState("all");

    return (
        <div className="flex w-full max-w-xl flex-col gap-4">
            <div className="flex items-center gap-2 rounded-2xl bg-white p-2">
                <label htmlFor="tool-search" className="sr-only">
                    {t("label")}
                </label>
                <input
                    id="tool-search"
                    type="text"
                    placeholder={t("placeholder")}
                    className="min-h-12 min-w-0 flex-1 bg-transparent px-4 text-lg text-navy-deep outline-none"
                />
                <button
                    type="button"
                    className="min-h-12 rounded-xl bg-navy px-7 text-base font-extrabold text-coral"
                >
                    {t("button")}
                </button>
            </div>

            <div className="flex flex-wrap gap-2.5">
                {categories.map((key) => (
                    <button
                        key={key}
                        type="button"
                        onClick={() => setActive(key)}
                        className={`min-h-11 rounded-full border px-5 text-base font-semibold ${active === key
                                ? "border-coral bg-coral text-navy"
                                : "border-[#4b4690] text-white"
                            }`}
                    >
                        {t(`categories.${key}`)}
                    </button>
                ))}
            </div>
        </div>
    );
}
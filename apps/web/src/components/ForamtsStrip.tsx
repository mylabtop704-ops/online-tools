import { useTranslations } from "next-intl"
import { format } from "path";
const formats = ['PNG', 'JPG', 'WEBP', 'HEIC', 'GIF', 'BMP', 'ICO', 'PDF'];
export function FormatsStrip() {
    const t = useTranslations('formats');
    return (
        <section className="bg-cream">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-10 py-6">
                <span className="font-bold text-muted">{t('title')}</span>
                <ul className="flex flex-wrap gap-2">
                    {formats.map((format) => (<li key={format}
                        dir='itr'
                        className="rounded-full border border-lavander bg-white px-4 py-1.5 text-sm font-bold text-navy">
                        {format}
                    </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
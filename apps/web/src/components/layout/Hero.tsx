import { SearchBar } from './SearchBar';
import { useTranslations } from 'next-intl'
import { HeroVisual } from './HeroVisual';
export function Hero() {
    const t = useTranslations('hero');
    return (
        <section className='bg-navy text-white'>
            <div className='mx-auto grid max-w-6xl items-center gap-8 px-10 pb-10 pt-10 lg:grid-cols-[1.1fr_0.9fr]'>
                <div className='flex flex-col items-start gap-6'>
                    <span className='rounded-full border border-[#4b4690] px-4 py-1.5 text-sm font-bold text-coral'>
                        {t("badge")}
                    </span>
                    <h1 className='text-5xl font-extrabold leading-tight md:text-6xl'>
                        {t('titleStart')}{''}
                        <span className='text-coral'>{('titleHighlight')}</span>
                    </h1>
                    <p className='max-w-lg text-xl leading-9 text-lavander'>
                        {t('description')}
                    </p>
                    <SearchBar />
                </div>
                <HeroVisual />
            </div>
        </section>
    )
}
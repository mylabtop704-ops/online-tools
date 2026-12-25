'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
const tabs = ['convert', 'resize', 'qr', 'edit'];

export function TryTool() {
    const t = useTranslations('tryTool');
    const [active, setActive] = useState('convert');
    return (
        <section className='mx-auto max-w-6xl px-6 pb-2 pt-14 text-navy-deep'>
            <div className='flex flex-col gap-7 rounded-[32px] bg-peach p-6 md:p-12'>
                <div className='flex flex-wrap items-center justify-between gap-5'>
                    <div>
                        <h2 className='mb-1.5 text-4xl font-extrabold'>{t('title')}</h2>
                        <p className='text-lg text-ink'>{t('subtitle')}</p>
                    </div>
                    <div className='flex flex-wrap gap-2'>
                        {tabs.map((key) => (
                            <button key={key}
                                type='button'
                                onClick={() => setActive(key)} className={`min-h-11 rounded-full px-5 font-bold ${active === key ? 'bg-navy text-coral' : 'bg-sand text-navy-deep'}`}>
                                {t(`tabs.${key}`)}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )

}
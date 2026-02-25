import { Button } from '@/components/ui/button';
import { useTranslations } from 'next-intl';

export function TopicsList() {
    const t = useTranslations("Stories");

    const TOPICS = [
        { id: 'tradition', label: t('topic_tradition'), active: true },
        { id: 'nature', label: t('topic_nature'), active: false },
        { id: 'people', label: t('topic_people'), active: false },
        { id: 'culinary', label: t('topic_culinary'), active: false },
        { id: 'craftsmanship', label: t('topic_craftsmanship'), active: false },
    ];

    return (
        <div className="w-full border-b border-white/5 py-8 flex items-center gap-4">
            <span className="text-sm font-medium text-gray-400 uppercase tracking-widest shrink-0">{t("explore_topics")}</span>

            <div className="flex-1 overflow-x-auto scrollbar-hide">
                <div className="flex items-center gap-3 min-w-max">
                    {TOPICS.map((topic) => (
                        <Button
                            key={topic.id}
                            variant={topic.active ? "default" : "outline"}
                            className={`rounded-full px-5 py-2 transition-colors ${topic.active
                                ? 'bg-orange-500 hover:bg-orange-400 text-black font-semibold border-orange-500'
                                : 'bg-transparent border-white/20 text-orange-300 hover:bg-orange-500/10 hover:border-orange-500/50 hover:text-orange-400'
                                }`}
                        >
                            {topic.label}
                        </Button>
                    ))}
                </div>
            </div>
        </div>
    );
}

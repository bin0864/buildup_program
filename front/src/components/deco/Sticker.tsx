import {
    Heart,
    Star,
    Sun,
    Sparkles,
    Camera,
    ArrowRight
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { StickerName } from '../../types/ui'

interface StickerProps {
    name: StickerName
    size?: number
    className?: string
}

const STICKERS: Record<StickerName, LucideIcon> = {
    heart: Heart,
    star: Star,
    sun: Sun,
    spark: Sparkles,
    camera: Camera,
    arrow: ArrowRight
}

export default function Sticker({
    name,
    size = 32,
    className = ''
}: StickerProps) {
    const Icon = STICKERS[name]

    return (
        <Icon
            size={size}
            className={className}
        />
    )
}
import {
    CinematicChapter,
    InkChapter,
    LayeredChapter,
    StageChapter,
    TypographicChapter,
  } from './ShowcaseChapters.jsx'
  
  const sequence = [
    CinematicChapter,
    LayeredChapter,
    StageChapter,
    TypographicChapter,
    InkChapter,
  ]
  
  export function ProjectShowcase({ items, total, onView }) {
    return (
      <div className="flex flex-col gap-28 md:gap-44">
        {items.map((item, i) => {
          const Chapter = sequence[i % sequence.length]
          const flip = Math.floor(i / sequence.length) % 2 === 1
          return (
            <Chapter
              key={item.number}
              item={item}
              total={total}
              flip={flip}
              priority={i === 0}
              onView={() => onView(i)}
            />
          )
        })}
      </div>
    )
  }
  
  
interface Props {
    text: string,
}

export default function HeroText({text}: Props) {
    return (
            <p className="mt-auto pt-2 pb-2 text-2xl/9">
              {text}
            </p>
    )
}
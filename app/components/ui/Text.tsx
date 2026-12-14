interface Props {
    text: string
    className?: string;
}

export default function Text({text, className = ""}: Props) {
    return (
        <p className={`text-xl p-2 ${className}`}>
            {text}
        </p>
    )   
}
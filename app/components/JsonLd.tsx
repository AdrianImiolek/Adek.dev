export default function JsonLd({ data }: { data: object }) {
    // .replace(/</g, '\\u003c') zabezpiecza przed zamknięciem tagu <script> przez treść w danych.
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
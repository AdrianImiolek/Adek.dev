import { CheckShield, Code, MonitorWide} from '@boxicons/react';
import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Text from '../ui/Text';
import ServiceSection from './ServiceSection';

export default function Services() {
  const service = [
    {
      id: 1,
      serviceIcon: <Code className="text-main mr-2" removePadding aria-hidden="true" />,
      serviceTitle: 'Tworzenie i projektowanie stron internetowych',
      serviceText: 'Twoja firma zasługuje na własne miejsce w internecie. Tworzę strony od podstaw, dbając o ich wygląd, funkcjonalność i dopasowane do potrzeb Twojego biznesu',
      servicePerks: ["Indywidualny projekt dopasowany do Twojej marki", "Przejrzysty układ i intuicyjna nawigacja","Kodowanie i wdrożenie strony internetowej","Responsywność na telefonach, tabletach i komputerach","Podstawowa optymalizacja i SEO","Testowanie i przygotowanie strony do publikacji"],
      serviceForWho: "Dla firm i osób, które chcą zaistnieć w internecie, zaprezentować swoją ofertę lub zbudować profesjonalny wizerunek. Niezależnie od tego, czy potrzebujesz prostej strony wizytówki czy bardziej rozbudowanej witryny, wspólnie dobierzemy odpowiednie rozwiązanie",
    },
    {
      id: 2,
      serviceIcon: <MonitorWide className="text-main mr-2" removePadding aria-hidden="true" />,
      serviceTitle: 'Edycja i modernizacja istniejących stron',
      serviceText: 'Nie każda strona wymaga budowania od nowa, czasem wystarczy odświeżyć jej wygląd, poprawić niedziałające elementy lub rozbudować ją o nowe funkcjonalności.',
      servicePerks: ["Odświeżenie wyglądu i układu strony", "Dodanie nowych sekcji i podstron","Poprawa wyświetlania na urządzeniach mobilnych","Wprowadzenie zmian w treściach i elementach graficznych","Poprawianie błędów i niedziałających funkcjonalności","Rozbudowa strony o nowe elementy i rozwiązania"],
      serviceForWho: "Dla właścicieli stron, które wymagają odświeżenia, zmian lub dostosowania do rozwoju firmy.",
    },
     {
      id: 3,
      serviceIcon: <CheckShield className="text-main mr-2" removePadding aria-hidden="true" />,
      serviceTitle: 'Opieka nad stronami internetowymi',
      serviceText: 'Strona internetowa wymaga uwagi również po jej uruchomieniu. Zmienia się oferta firmy, pojawiają się nowe informacje, a czasem trzeba coś poprawić lub zaktualizować. Pomogę Ci zadbać o witrynę na co dzień, aby pozostała aktualna, sprawna i dopasowana do potrzeb Twojej działalności.',
      servicePerks: ["Aktualizowanie treści i zdjęć","Dodawanie nowych informacji i niewielkich sekcji","Wprowadzanie drobnych zmian wizualnych","Sprawdzanie poprawności działania strony","Pomoc w rozwiązywaniu bieżących problemów","Wsparcie w dalszym rozwoju witryny"],
      serviceForWho: "Dla osób, które mają już swoją stronę internetową, ale nie chcą samodzielnie zajmować się jej aktualizacją i drobnymi zmianami. To dobre rozwiązanie, jeśli zależy Ci na tym, aby witryna była na bieżąco, a w razie potrzeby mieć kogoś, do kogo możesz się zwrócić.",
    },
  ];

  return (
    <Section>
      <SectionTitle text1="Usługi" text2="Dopasowane do Twojej firmy" />
      <Text text="Każda firma jest inna i ma inne potrzeby. Jedni potrzebują prostej strony, która przedstawia ich ofertę, inni rozbudowanej witryny z dodatkowymi funkcjonalnościami. Do każdego projektu podchodzę indywidualnie, dobierając rozwiązania do Twojej działalności, oczekiwań i budżetu." />
      <div className="services-cards p-2 md:p-5 lg:p-10">
        {service.map(({ id, serviceIcon, serviceTitle, serviceText,servicePerks,serviceForWho }) => (
          <ServiceSection
            key={id}
            serviceIcon={serviceIcon}
            serviceTitle={serviceTitle}
            serviceText={serviceText}
            servicePerks={servicePerks}
            serviceForWho={serviceForWho}
          />
        ))}
      </div>
    </Section>
  );
}

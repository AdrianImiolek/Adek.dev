import { ReactNode } from 'react';

type Props = {
  className?: string;
  children: ReactNode;
};

export default function Section({ className = "", children }: Props) {
  return (
    <section className={`${className} pt-5 pb-5 md:pt-10 md:pb-10`}>
      <div className="wrapper">{children}</div>
    </section>
  );
}

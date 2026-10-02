interface ContactsHeaderProps {
  dictionary: {
    contacts: {
      label: string;
      title: {
        line1: string;
        line2: string;
      };
      description: string;
    };
  };
}

export default function ContactsHeader({
  dictionary,
}: ContactsHeaderProps) {
  return (
    <div className="content-background mb-16 max-w-4xl">
      <span className="mb-6 block font-medium uppercase tracking-[0.2em] opacity-50">
        06 — {dictionary.contacts.label}
      </span>

      <h1 className="text-5xl font-semibold leading-[0.9] tracking-[-0.06em] md:text-7xl lg:text-8xl">
        {dictionary.contacts.title.line1}
        <br />
        <span className="hero-name-gradient">
          {dictionary.contacts.title.line2}
        </span>
      </h1>

      <p className="mt-8 max-w-2xl text-base font-medium leading-relaxed opacity-60 md:text-lg">
        {dictionary.contacts.description}
      </p>
    </div>
  );
}
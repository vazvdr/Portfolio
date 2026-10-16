interface AboutContentProps {
  dictionary: any;
  experience: string;
}

export default function AboutContent({
  dictionary,
  experience,
}: AboutContentProps) {
  return (
    <div className="content-background w-full max-w-3xl">
      <span className="mb-6 mt-10 block font-medium uppercase tracking-[0.2em]">
        01 — {dictionary.menu.about}
      </span>

      <h1 className="mb-8 mt-10 text-4xl font-semibold tracking-[-0.05em] md:text-6xl lg:text-6xl">
        {dictionary.about.title}
      </h1>

      <div className="about-description space-y-5 leading-relaxed">
        <p>
          {dictionary.about.paragraph1.text1}{' '}
          <strong className="about-highlight">
            {dictionary.about.paragraph1.highlight1}
          </strong>{' '}
          {dictionary.about.paragraph1.text2}{' '}
          <strong className="about-highlight">
            {experience}
          </strong>{' '}
          {dictionary.about.paragraph1.text3}{' '}
          <strong className="about-highlight">
            {dictionary.about.paragraph1.highlight3}
          </strong>
          {dictionary.about.paragraph1.text4}{' '}
          <strong className="about-highlight">
            {dictionary.about.paragraph1.highlight4}
          </strong>
          {dictionary.about.paragraph1.text5}
        </p>

        <p>
          {dictionary.about.paragraph2.text1}{' '}
          <strong className="about-highlight">
            {dictionary.about.paragraph2.highlight1}
          </strong>{' '}
          {dictionary.about.paragraph2.text2}{' '}
          <strong className="about-highlight">
            {dictionary.about.paragraph2.highlight2}
          </strong>
          {dictionary.about.paragraph2.text3}{' '}
          <strong className="about-highlight">
            {dictionary.about.paragraph2.highlight3}
          </strong>{' '}
          {dictionary.about.paragraph2.text4}{' '}
          <strong className="about-highlight">
            {dictionary.about.paragraph2.highlight4}
          </strong>{' '}
          {dictionary.about.paragraph2.text5}
        </p>

        <p>
          {dictionary.about.paragraph3.text1}{' '}
          <strong className="about-highlight">
            {dictionary.about.paragraph3.highlight1}
          </strong>
          {dictionary.about.paragraph3.text2}{' '}
          <strong className="about-highlight">
            {dictionary.about.paragraph3.highlight2}
          </strong>
          {dictionary.about.paragraph3.text3}
        </p>
      </div>
    </div>
  );
}
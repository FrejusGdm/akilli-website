import "./manifesto.css";

import Image from "next/image";
import { ColorModeControl } from "@/components/color-mode-control";

export default function Vision() {
  return (
    <div className="manifesto__shell">
      <aside className="manifesto__rail" aria-hidden="true">
        Akilli
      </aside>
      <article className="manifesto">
        <div className="manifesto__intro">
          <h1 className="manifesto__title">
            <span>I am building an</span>
            <span>AI-native university.</span>
          </h1>

          <p className="manifesto__lead">
            I keep asking myself this. If we were designing the education
            system in Benin from scratch today, knowing that{" "}
            <mark>every student could have a personal tutor</mark>, what
            would we do differently?
          </p>
          <p className="manifesto__lead">
            Would we still put kids in the same class just because they’re
            the same age? And even if we did, why would we expect them to
            learn at the same pace?
          </p>
          <p className="manifesto__lead">
            How would a teacher spend her time if every student in her
            class could get one-on-one help whenever they needed it?
          </p>
          <p className="manifesto__lead">
            For that matter, does a university need a physical campus?
          </p>
          <p className="manifesto__lead">
            I grew up in Benin. Education took me to Dartmouth and then to
            Tsinghua. <strong>Why should a kid back home have to leave
            Benin to get the kind of education I’ve had?</strong>
          </p>
          <p className="manifesto__lead">
            <mark>With Akilli, I want to make personalized education available
            to an entire country, from primary school through university.</mark>{" "}
            I’m starting in Benin. I want to take it across West Africa.
          </p>
        </div>

        <figure className="manifesto__hero">
          <div className="manifesto__heroFrame">
            <Image
              src="/hero-notion-africa.png"
              alt="Notion-style illustration of a student and mentor learning beside a low-cost device, with Africa and West Africa on a wall map."
              fill
              className="manifesto__heroImg"
              sizes="(max-width: 768px) 100vw, min(100%, 60rem)"
              priority
            />
          </div>
        </figure>

        <section className="manifesto__section" aria-labelledby="kicker-from">
          <h2 id="kicker-from" className="manifesto__kicker">
            The problem
          </h2>
          <p>
            Personalized education is a loaded idea in the United States.
            I’m not trying to win that argument. I’m thinking about a kid
            back home in Benin who wants to study something nobody nearby
            teaches.
          </p>
          <p>
            For that student, the choice is often between{" "}
            <mark>some access and no access at all.</mark>
          </p>
          <p>
            I ranked first among about 80,000 students on the baccalauréat
            in Benin. Every one of us who sat for that exam had already
            made it to the end of secondary school.
          </p>
          <p>
            In its 2024 report, UNICEF estimated that{" "}
            <a href="https://www.unicef.org/benin/media/3711/file/Rapport%20Annuel%202024_UNICEF%20Benin.pdf.pdf#page=3">
              <mark>1.9 million children in Benin were out of school</mark>
            </a>.
          </p>
          <p>
            Even getting to the end of primary school doesn’t guarantee
            you can read. Using data from before the pandemic, the World
            Bank estimated that{" "}
            <a href="https://documents1.worldbank.org/curated/en/099062524153013290/pdf/P179209-a499da24-e230-421f-96c1-45c9ff525a14.pdf">
              <mark>56% of children in Benin</mark>
            </a>{" "}
            were below the minimum reading level for the end of primary
            school. That estimate includes children out of school.
          </p>
          <p>
            Africa has the youngest population in the world. About{" "}
            <a href="https://ecosoc.un.org/sites/default/files/2024-04/Africa-regional-Session-EYF2024.pdf">
              <mark>6 in 10 people are under 25</mark>
            </a>. UNESCO estimates that sub-Saharan Africa needs{" "}
            <a href="https://www.unesco.org/sdg4education2030/en/articles/global-report-teachers-what-you-need-know">
              <mark>15 million new teachers by 2030</mark>
            </a>{" "}
            to reach every child in primary and secondary school.
          </p>
          <p>
            We need more schools and we need to train more teachers.
            I also think we have a chance to rethink what happens inside
            those schools as we build them.
          </p>
        </section>

        <section
          className="manifesto__section"
          aria-labelledby="kicker-building"
        >
          <h2 id="kicker-building" className="manifesto__kicker">
            Personalized learning
          </h2>
          <p>
            I’m starting with Benin’s curriculum for grades six through
            nine. One of the first things I’d change is how we decide
            when a student is ready to move on.
          </p>
          <p>
            Say I get 12 out of 20 on a math exam. I pass. What happens
            to the eight points I missed? If I lost them because I never
            quite understood fractions, I’m going to have a hard time
            with algebra next year.
          </p>
          <p>
            I’d want Akilli to work through those mistakes with me, give
            me time to practice and check a few weeks later that I can
            still do it on my own. In the meantime, if I’m good at
            geometry, let me keep going.
          </p>
          <p>
            Now give a teacher that information for every student in her
            class. She can spend the morning working on fractions with the
            kids who need her while the others work through different parts
            of the curriculum. <mark>The whole class can learn together
            without having to move at the same pace.</mark>
          </p>
        </section>

        <section className="manifesto__section" aria-labelledby="kicker-now">
          <h2 id="kicker-now" className="manifesto__kicker">
            Voice and edge AI
          </h2>
          <p>
            I grew up speaking Adja and French. I want a student to be
            able to read a problem in French and explain out loud in Adja
            how she got her answer. She might switch between the two
            halfway through a sentence.
          </p>
          <p>
            I’d love to have Khan Academy videos in Adja. But even if I
            translated every video and put them all on a phone, I’d still
            have to fit the lessons to Benin’s curriculum. And when a
            student asks a question in Adja, what happens next?
          </p>
          <p>
            This is why I’m interested in <mark>edge AI</mark>. I want the
            models that listen to her, work through the problem with her
            and respond by voice to run on the phone or tablet she already
            has access to. Even with the internet off, she should be able
            to ask another question and pick up where she left off tomorrow.
          </p>
        </section>

        <section className="manifesto__section" aria-labelledby="kicker-why">
          <h2 id="kicker-why" className="manifesto__kicker">
            Why me?
          </h2>
          <p>
            I believe in education. It made me who I am. A lot of people
            invested in mine and I feel like I need to give back.
          </p>
          <p>
            I studied computer science at Dartmouth. I’ve been doing
            research on translation between French and Adja, my mother
            tongue. I’ve also been looking at how much of a math tutor
            I can get to run on an inexpensive phone.
          </p>
          <p>
            I’m in Beijing now as a Schwarzman Scholar at Tsinghua.
            I’m learning about how schools here in China approach
            personalized learning. I want to understand what teachers
            actually do differently in class and what would make sense
            to bring back to Benin.
          </p>
          <ul
            className="manifesto__schools"
            style={{ borderBlock: "none" }}
            aria-label="Education and scholarships"
          >
            <li>
              <Image src="/dartmouth-2.png" alt="" width={48} height={48} />
              <div><strong>Dartmouth College</strong>Computer Science, 2026</div>
            </li>
            <li>
              <Image src="/schwarzman.png" alt="" width={48} height={48} />
              <div><strong>Schwarzman Scholar</strong>Tsinghua University</div>
            </li>
            <li>
              <Image src="/rhodes.png" alt="" width={48} height={48} />
              <div><strong>Rhodes Scholar-Elect</strong>Oxford, 2027 · West Africa</div>
            </li>
          </ul>
        </section>

        <section
          className="manifesto__section"
          aria-labelledby="kicker-vision"
        >
          <h2 id="kicker-vision" className="manifesto__kicker">
            Infrastructure for education
          </h2>
          <p>
            I want a teacher to be able to run her class with Akilli.
            I also want a community that has no school to be able to
            start one.
          </p>
          <p>
            Imagine a town with a room, a few shared tablets and people
            willing to teach. What would it take for them to offer the
            same quality of education as the best school in Cotonou?
          </p>
          <p>
            They’d need a full curriculum in the languages their students
            speak. They’d need a way to train local teachers, bring in
            specialists from elsewhere and assess what students can do.
            And the work those students put in would have to count when
            they apply to a university or for a job.
          </p>
          <figure className="manifesto__hero manifesto__hero--inline">
            <div className="manifesto__heroFrame">
              <Image
                src="/hero-autonomous-learning-space.png"
                alt="Etched illustration of students learning at their own pace in a West African autonomous learning space, with books, a small AI tutor device, and a map of Africa on the wall."
                fill
                className="manifesto__heroImg"
                sizes="(max-width: 768px) 100vw, min(100%, 60rem)"
              />
            </div>
          </figure>
          <p>
            That’s what I mean by <mark>infrastructure for education.</mark>{" "}
            If a group of teachers in Benin spends years figuring out how
            to teach math exceptionally well, I want every school in the
            country to be able to use their work, in its own language,
            even offline.
          </p>
          <p>
            And I want to go all the way through university. I studied
            computer science at Dartmouth. If all I’d had were recordings
            of the lectures, who would I have gone to when I got
            stuck? Who would I have built things with?
          </p>
          <p>
            I picture students in towns across West Africa working on
            projects together, meeting regularly with professors and
            getting their work reviewed by people who practice what
            they teach. They’d belong to the same university even if
            they’d never set foot on the same campus.
          </p>
        </section>

        <p className="manifesto__pullquote">
          I want Benin to be the first country in the world where every
          child gets a personalized education.
        </p>

        <p className="manifesto__close" id="contact">
          If you’re teaching in Benin, I’d love to hear from you. If
          every student in your class had a personal tutor,
          what would you do differently on Monday morning?
        </p>

        <p className="manifesto__signoff">- Josué</p>

        <p className="manifesto__contact">
          <a href="mailto:josue.f.godeme.26@dartmouth.edu">
            Email Josué
          </a>
        </p>
      </article>
      <div className="manifesto__floatingControls">
        <ColorModeControl />
      </div>
    </div>
  );
}

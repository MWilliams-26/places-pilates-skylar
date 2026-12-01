import { useState } from 'react';
import { Accordion, ContactForm, type FormAdapter } from '@mwilliams/ui';
import { Link, useSearchParams } from 'react-router-dom';
import { contactTopics, links, studio } from '../content';
import { Note, Photo, Star } from '../components/Brand';
import { PageHead, Placeholder } from '../components/Layout';

const faqs = [
  {
    id: 'performer',
    title: 'Do I need to be a performer?',
    content: <p>No. Places is built around performers, and everyone is welcome. If you want to move better and feel stronger, come take class.</p>,
  },
  {
    id: 'new',
    title: 'I’ve never done Pilates. Can I come?',
    content: (
      <p>
        Yes. Tell Skylar it’s your first time when you book. <Placeholder>Beginner guidance and class levels to confirm</Placeholder>
      </p>
    ),
  },
  {
    id: 'where',
    title: 'Where is the studio?',
    content: (
      <p>
        Places now has a studio of its own in New York City, open {studio.hours}. <Placeholder>Address and opening date to confirm</Placeholder>
      </p>
    ),
  },
  {
    id: 'wear',
    title: 'What should I wear or bring?',
    content: (
      <p>
        Places is a shoes-off studio. <Placeholder>Clothing, grip socks, and what to bring to confirm</Placeholder>
      </p>
    ),
  },
  {
    id: 'book',
    title: 'How do I book?',
    content: (
      <p>
        Online, on the <Link to="/book">Schedule</Link> page.
      </p>
    ),
  },
  {
    id: 'virtual',
    title: 'Can I take class if I’m not in New York?',
    content: (
      <p>
        <Placeholder>Skylar to confirm whether virtual sessions continue</Placeholder>
      </p>
    ),
  },
  {
    id: 'rent',
    title: 'I’m an instructor. Can I rent the studio?',
    content: (
      <p>
        Yes, by the hour, for private sessions, classes, and self practice. <Link to="/studio#rent-title">See rental rates and terms</Link>
      </p>
    ),
  },
  {
    id: 'cancel',
    title: 'What if I need to cancel?',
    content: (
      <p>
        <Placeholder>Cancellation and late-arrival policy to confirm</Placeholder>
      </p>
    ),
  },
];

/**
 * Where messages are sent. null keeps the form in preview mode: it validates
 * and shows the subject line, but sends nothing. To deliver to Skylar's inbox
 * (FormSubmit sends her a one-time activation email on the first message):
 *   import { formSubmitAdapter } from '@mwilliams/ui';
 *   const delivery: FormAdapter | null = formSubmitAdapter({ target: links.email });
 */
const delivery: FormAdapter | null = null;

export function Contact() {
  const [params] = useSearchParams();
  const defaultTopic = contactTopics.find((t) => t.id === params.get('topic'))?.label;
  const [subject, setSubject] = useState('');

  // The topic leads the email subject, so Skylar knows what a message is about before opening it.
  const adapter: FormAdapter = {
    ...delivery,
    async submit(data) {
      const line = `${String(data.get('topic'))} · ${String(data.get('name'))} · Places website`;
      data.set('_subject', line);
      setSubject(line);
      if (delivery) await delivery.submit(data);
    },
  };

  return (
    <>
      <PageHead
        kicker="Contact & FAQ"
        title={
          <>
            Say <em>hello.</em>
          </>
        }
        lede="Questions about classes, memberships, or renting the studio? Send a message, or find a quick answer below."
      />

      <section className="section contact" aria-labelledby="message">
        <div className="wrap faq__grid">
          <div>
            <h2 id="message" className="section-title">
              Send a message
            </h2>
            <p className="contact__lede">Pick a topic so Skylar knows what it’s about before she opens it.</p>
            <ContactForm
              key={defaultTopic}
              adapter={adapter}
              topics={contactTopics.map((t) => t.label)}
              defaultTopic={defaultTopic}
              showPhone
              honeypot="_honey"
              labels={{
                topic: 'What’s it about?',
                submit: 'Send message',
                successTitle: delivery ? 'Message sent' : 'Message ready (preview)',
                successMessage: delivery ? (
                  'Thanks! Skylar will get back to you soon.'
                ) : (
                  <>
                    Sending isn’t switched on in this preview, so nothing was sent. Skylar’s inbox would show: <strong>{subject}</strong>
                  </>
                ),
              }}
              className="contact__form"
            />
          </div>
          <aside className="contact-card" aria-labelledby="contact-title">
            <Photo src="/images/ig/skylar-portrait.webp" alt="Skylar Soehner, smiling" variant="print" className="contact-card__photo" />
            <h2 id="contact-title" className="live-booking__title">
              Other ways to connect
            </h2>
            <p>Skylar answers every message herself.</p>
            <p className="contact-card__actions">
              <a href={links.instagram} rel="noopener" className="btn btn--outline">
                Instagram
              </a>
            </p>
            <dl className="contact-list">
              <div>
                <dt>Email</dt>
                <dd>
                  <span className="contact-list__email">{links.email}</span>
                </dd>
              </div>
              <div>
                <dt>Instagram</dt>
                <dd>
                  <a href={links.instagram} rel="noopener">
                    @placespilates
                  </a>
                </dd>
              </div>
              <div>
                <dt>Book</dt>
                <dd>
                  <Link to="/book">See open times</Link>
                </dd>
              </div>
              <div>
                <dt>Where</dt>
                <dd>New York City</dd>
              </div>
            </dl>
            <Note arrow="left" className="contact-card__note">
              say hi!
            </Note>
          </aside>
        </div>
      </section>

      <section className="section faq" aria-labelledby="faq-title">
        <div className="wrap faq__inner">
          <h2 id="faq-title" className="section-title">
            Questions, answered
          </h2>
          <Accordion items={faqs} variant="lines" className="faq__list" />
          <p className="faq__draft">
            <Star /> Draft answers for Skylar to review.
          </p>
        </div>
      </section>

    </>
  );
}

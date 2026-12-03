import { useState, type FormEvent } from 'react';
import { Field, Input, StatusMessage } from '@mwilliams/ui';
import { Link } from 'react-router-dom';
import { contactHref, links, studio } from '../content';
import { Frame, Star } from '../components/Brand';
import { PageHead, Placeholder } from '../components/Layout';

/** Studio details from the rental agreement (November 2026) and updated Renter Policies.docx (December 3, 2026). */
export function Studio() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter an email like name@example.com.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <>
      <PageHead
        kicker="The studio"
        title={
          <>
            A home for <em>Places.</em>
          </>
        }
        lede="Places, Pilates has a studio of its own: reformers, a mat room, and a place for the theater community to move."
      />

      <section className="section studio-visit" aria-labelledby="visit-title">
        <div className="wrap studio-visit__grid">
          <div>
            <h2 id="visit-title" className="section-title">
              Visit
            </h2>
            <dl className="facts">
              <div>
                <dt>Hours</dt>
                <dd>{studio.hours}</dd>
              </div>
              <div>
                <dt>Where</dt>
                <dd>
                  New York City · <Placeholder>Address to confirm</Placeholder>
                </dd>
              </div>
              <div>
                <dt>Opening</dt>
                <dd>
                  <Placeholder>Opening date to confirm</Placeholder>
                </dd>
              </div>
              <div>
                <dt>Contact</dt>
                <dd>
                  <Link to={contactHref()}>Send a message</Link>
                </dd>
              </div>
            </dl>
          </div>
          <div>
            <h3 className="about__subhead">In the studio</h3>
            <ul className="star-list">
              <li>
                <Star /> We’re a shoes-off studio. Indoor shoes only.
              </li>
              <li>
                <Star /> Wear appropriate fitness clothing, with nothing that could damage the equipment.
              </li>
              <li>
                <Star /> Water only: no food or other drinks in the studio.
              </li>
              <li>
                <Star /> It’s a shared space, so keep voices low.
              </li>
              <li>
                <Star /> Photos and videos are welcome, as long as they don’t show or disrupt other clients.
              </li>
              <li>
                <Star /> No overnight storage. Anything left behind goes to lost and found for 30 days.
              </li>
              <li>
                <Star /> Places, Pilates is not responsible for lost or stolen items.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section rent" aria-labelledby="rent-title">
        <div className="wrap">
          <p className="kicker">
            <Star /> For instructors
          </p>
          <h2 id="rent-title" className="section-title">
            Rent the studio
          </h2>
          <p className="rent__lede">
            Certified instructors can rent the studio by the hour for private sessions, classes, and self practice, any time during studio
            hours.
          </p>

          <div className="rate-cards">
            <section className="rate-card rate-card--burgundy" aria-labelledby="rent-rates">
              <h3 id="rent-rates">Rates</h3>
              <dl>
                <div>
                  <dt>
                    Private session
                    <span className="rate-card__note">1:1, in the shared space</span>
                  </dt>
                  <dd>$35/hr</dd>
                </div>
                <div>
                  <dt>
                    Class session
                    <span className="rate-card__note">The full mat room</span>
                  </dt>
                  <dd>$60/hr</dd>
                </div>
              </dl>
              <p className="rent__terms">One-hour minimum, then half-hour increments. Sessions can start on the hour or half hour.</p>
              <h3>Payment</h3>
              <ul className="star-list">
                <li>
                  <Star /> Buy a package and credits are deducted as sessions occur.
                </li>
                <li>
                  <Star /> Without a package, sessions from Sunday through Saturday are charged the following Sunday.
                </li>
                <li>
                  <Star /> Pay by credit or debit card. A card must be kept on file to rent.
                </li>
                <li>
                  <Star /> All sales final. No refunds.
                </li>
              </ul>
            </section>

            <section className="rate-card" aria-labelledby="rent-booking">
              <h3 id="rent-booking">Booking</h3>
              <ul className="star-list">
                <li>
                  <Star /> Book online up to 12 hours ahead; send a message for anything later.
                </li>
                <li>
                  <Star /> Cancel 12 hours or more before at no charge. Later cancellations are charged in full.
                </li>
                <li>
                  <Star />{' '}
                  <span>
                    Reschedule for free, space permitting. Email <a href={`mailto:${links.email}`}>{links.email}</a>.
                  </span>
                </li>
                <li>
                  <Star /> Free self practice for renting instructors during studio hours. Self practice may be cancelled to give priority to
                  classes and rental sessions.
                </li>
              </ul>
            </section>

            <section className="rate-card" aria-labelledby="rent-before">
              <h3 id="rent-before">Before you rent</h3>
              <ul className="star-list">
                <li>
                  <Star /> Sign the rental agreement, and make sure you and your clients have signed all current waivers and terms.
                </li>
                <li>
                  <Star /> Send proof of certification. Teach only on apparatus you’re certified on.
                </li>
                <li>
                  <Star /> Send proof of instructor insurance, renewed every year.
                </li>
                <li>
                  <Star /> You’re responsible for your clients’ safety and behavior in the studio, and for any damage during your session.
                </li>
                <li>
                  <Star /> Make sure your clients wear appropriate fitness clothing, with nothing that could damage the equipment.
                </li>
                <li>
                  <Star /> Reset and disinfect all equipment and props you used. Lock up if no staff are on site.
                </li>
              </ul>
            </section>
          </div>

          <p className="rent__cta">
            <Link to={contactHref('rental')} className="btn btn--brick btn--lg">
              Ask about renting
            </Link>
          </p>
        </div>
      </section>

      <section className="section interest" aria-labelledby="interest-title">
        <div className="wrap interest__grid">
          <Frame label="The studio, opening day" variant="tape" tone="salmon" className="interest__photo" />
          <div>
            <p className="tag">
              <Star /> Proposed: launch interest list
            </p>
            <h2 id="interest-title" className="section-title">
              Be the first to know
            </h2>
            <p>Get studio news and opening announcements by email. No commitment, no payment.</p>
            {sent ? (
              <StatusMessage tone="success" title="You’re on the list (prototype)">
                In the live site, {email} would be added to the studio’s mailing list. This preview stored nothing.
              </StatusMessage>
            ) : (
              <form className="interest__form" onSubmit={submit} noValidate>
                <Field id="interest-email" label="Email" required error={error || undefined}>
                  <Input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </Field>
                <button type="submit" className="btn btn--brick">
                  Keep me posted
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

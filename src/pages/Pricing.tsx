import { Link } from 'react-router-dom';
import { pricing } from '../content';
import { Note, Star } from '../components/Brand';
import { BookBand, PageHead, Placeholder } from '../components/Layout';

export function Pricing() {
  return (
    <>
      <PageHead
        kicker="Pricing & memberships"
        title={
          <>
            Fair prices, <em>by design.</em>
          </>
        }
        lede="Places is built to be affordable for the theater community. Memberships, class packs, and drop-ins, with presale rates for the people who join before the doors open."
      />

      <section className="section pricing" aria-labelledby="pricing-title">
        <div className="wrap">
          <div className="pricing__head">
            <h2 id="pricing-title" className="section-title">
              Memberships &amp; packs
            </h2>
            <p className="pricing__stamp">
              <Star /> Presale open
            </p>
            <Note arrow="left" className="pricing__note-hand">
              lock in the lowest rate
            </Note>
          </div>

          <div className="rate-cards">
            {pricing.map((g, gi) => (
              <section key={g.group} className={`rate-card${gi === 0 ? ' rate-card--burgundy' : ''}`} aria-labelledby={`rate-${gi}`}>
                <h3 id={`rate-${gi}`}>{g.group}</h3>
                <p className="rate-card__lede">{g.lede}</p>
                <dl>
                  {g.items.map((item) => (
                    <div key={item.name}>
                      <dt>
                        {item.name}
                        {item.note ? <span className="rate-card__note">{item.note}</span> : null}
                      </dt>
                      <dd>{item.price}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>

          <ul className="star-list pricing__terms">
            <li>
              <Star /> Membership credits don’t roll over from month to month.
            </li>
            <li>
              <Star /> Class packs expire 60 days after purchase.
            </li>
            <li>
              <Star />{' '}
              <span>
                Presale rates end when the studio opens. <Placeholder>Opening date to confirm</Placeholder>
              </span>
            </li>
          </ul>

          <div className="future-options">
            <h3>Private sessions, virtual sessions &amp; mat pop-ups</h3>
            <p>
              Not part of the new studio pricing. <Placeholder>Skylar to confirm whether these continue, and at what price</Placeholder>
            </p>
          </div>

          <p className="pricing__note">
            <Star />{' '}
            <span>
              Instructors can rent the studio by the hour. <Link to="/studio#rent-title">See rental rates</Link>
            </span>
          </p>
        </div>
      </section>

      <BookBand />
    </>
  );
}

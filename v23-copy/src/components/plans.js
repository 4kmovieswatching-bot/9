'use client';

import { useState } from 'react';
// Trip plans (list + detail), category pages and the destinations list.
import Link from './L';
import { useLang } from '../lib/i18n';
import { soon, weekendFrom } from '../data/extra';
import { SoonCard } from './extra';
import { tp, planRoute, circuitRoute } from '../lib/format';
import { circuits } from '../data/circuits';
import { destPath, paths } from '../lib/paths';
import { destinations, getDestination } from '../data/destinations';
import { tripPlans, getTripPlan } from '../data/trip-plans';
import { cats } from '../data/home';
import { Badge, Banner, DestCard, PlanCard, Section, Note } from './ui';

export function DestinationsPage() {
  const { t } = useLang();
  return (
    <>
      <Banner title={t('destPageTitle')} subtitle={t('destPageSub')} />
      <div className="wrap" style={{ padding: '30px 16px' }}>
        <ul className="grid">
          {destinations.map((d) => (
            <DestCard key={d.slug} d={d} />
          ))}
        </ul>
      </div>
    </>
  );
}

export function CategoryPage({ id }) {
  const { t, tx } = useLang();
  const c = cats.find((x) => x.id === id);
  const [city, setCity] = useState('surat');
  if (!c || !c.slugs) return null;
  const from = weekendFrom.find((w) => w.id === city);
  const list = id === 'weekend' ? from.places : [...c.slugs, ...(soon[id] || [])];
  return (
    <>
      <Banner title={tx(c.label)} />
      <div className="wrap" style={{ padding: '30px 16px' }}>
        {id === 'weekend' ? (
          <label className="form" style={{ marginBottom: 18 }}>
            {tx({ en: 'Where are you starting from?', gu: 'તમે ક્યાંથી નીકળશો?' })}
            <select value={city} onChange={(e) => setCity(e.target.value)}>
              {weekendFrom.map((w) => (
                <option key={w.id} value={w.id}>{tx(w.name)}</option>
              ))}
            </select>
          </label>
        ) : null}
        <ul className="grid">
          {list.map((s) => {
            if (typeof s !== 'string') return <SoonCard key={s.en} name={s} map={id === 'weekend'} />;
            const d = getDestination(s);
            return d ? <DestCard key={s} d={d} /> : null;
          })}
        </ul>
        {id === 'weekend' ? <p className="note">{t('suggestNote')}</p> : null}
      </div>
    </>
  );
}

export function PlansPage() {
  const { t, tx } = useLang();
  return (
    <>
      <Banner title={t('tpPageTitle')} subtitle={t('tpPageSub')} />
      <div className="wrap" style={{ padding: '30px 16px' }}>
        <ul className="grid plans-grid">
          {tripPlans.map((p) => (
            <PlanCard key={p.slug} plan={p} />
          ))}
        </ul>
        <h2 style={{ margin: '34px 0 6px' }}>{t('circuitsTitle')}</h2>
        <p className="note">{t('circuitsSub')}</p>
        <ul className="grid plans-grid">
          {circuits.map((c) => {
            const ds = c.stops.map((s) => getDestination(s)).filter(Boolean);
            return (
              <li className="card go" key={c.id}>
                <h3>{tp(tx(c.title))}</h3>
                <p>{tp(tx(c.summary))}</p>
                <ul className="chips">
                  {ds.map((d) => (
                    <li key={d.slug}>
                      <Link href={destPath(d.slug)}>{tp(tx(d.name))}</Link>
                    </li>
                  ))}
                </ul>
                <a className="btn out" target="_blank" rel="noopener noreferrer" href={circuitRoute(ds.map((d) => d.mapsQuery))}>
                  {t('circuitRoute')}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

export function PlanPage({ slug }) {
  const { t, tx } = useLang();
  const p = getTripPlan(slug);
  if (!p) return null;
  return (
    <>
      <Banner title={tx(p.title)} subtitle={tx(p.summary)} />
      <div className="wrap" style={{ padding: '26px 16px' }}>
        <Link className="back" href={paths.plans}>
          ← {t('tpPageTitle')}
        </Link>
        <div className="two">
          <div className="stack">
            <section className="card fact">
              <h2>{t('scheduleLbl')}</h2>
              {p.schedule.map((day) => (
                <div key={day.title.en}>
                  <span className="day">{tx(day.title)}</span>
                  <ol className="steps">
                    {day.stops.map((s, i) => {
                      const d = s.destination ? getDestination(s.destination) : null;
                      return (
                        <li key={i}>
                          {tp(tx(s.text))}
                          {d ? (
                            <>
                              {' '}
                              <Link href={destPath(d.slug)}>
                                <b>→ {tp(tx(d.name))}</b>
                              </Link>
                            </>
                          ) : null}
                        </li>
                      );
                    })}
                  </ol>
                </div>
              ))}
              <p className="note">{t('planNote')}</p>
            </section>
            <section className="card fact">
              <h2>{t('placesCovered')}</h2>
              <ul className="chips">
                {p.destinations.map((s) => {
                  const d = getDestination(s);
                  return d ? (
                    <li key={s}>
                      <Link href={destPath(s)}>{tp(tx(d.name))}</Link>
                    </li>
                  ) : null;
                })}
              </ul>
            </section>
          </div>
          <aside className="stack">
            <section className="card fact">
              <h2>{t('startingPoint')}</h2>
              <p>{t('surat')}</p>
              <div className="row">
                <h2>{t('distanceTime')}</h2>
                {p.roadKm && p.roadKmStatus === 'official' && p.travelTimeStatus !== 'official' ? (
                  <span className="badge b-official">
                    {tx({ en: `${p.roadKm} km (Gujarat Tourism) | Travel time pending`, gu: `${p.roadKm} કિમી (ગુજરાત ટુરિઝમ) | મુસાફરીનો સમય બાકી` })}
                  </span>
                ) : (
                  <Badge status={p.distanceTime ? 'draft' : 'pending'} />
                )}
              </div>
              <p>{p.distanceTime ? tp(tx(p.distanceTime)) : t('pendingText')}</p>
              <p className="note">{t('planSourcesNote')}</p>
              <a className="btn" target="_blank" rel="noopener noreferrer" href={planRoute(p)}>
                {t('routeBtn')}
              </a>
            </section>
            <section className="card fact">
              <h2>{t('foodStops')}</h2>
              <p>{t('foodStopsDesc')}</p>
              <Link href={paths.food}>
                <b>{t('toolFood')} →</b>
              </Link>
              <div className="row" style={{ marginTop: 10 }}>
                <h2>{t('stayLbl')}</h2>
                <Badge status="pending" />
              </div>
              <p>{t('pendingText')}</p>
            </section>
            <section className="card">
              <Link href={paths.budget}>
                <b>{t('budgetLink')} →</b>
              </Link>
              <Link href={paths.safety}>
                <b>{t('seeSafety')} →</b>
              </Link>
            </section>
          </aside>
        </div>
      </div>
    </>
  );
}

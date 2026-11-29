'use client'

import { useState } from 'react'
import { ArrowDownLeft, ArrowRight, ArrowUpRight, Check, CircleAlert } from 'lucide-react'

function Person({ initials, name, label, tone }: { initials: string; name: string; label: string; tone: 'blue' | 'sand' }) {
  return (
    <div className="person-row">
      <div className={`avatar avatar-${tone}`} aria-hidden="true">{initials}</div>
      <div className="person-copy">
        <span className="person-label">{label}</span>
        <span className="person-name">{name}</span>
      </div>
    </div>
  )
}

export default function Page() {
  const [reviewOpen, setReviewOpen] = useState(false)
  const [hasReviewed, setHasReviewed] = useState(false)
  const [acknowledged, setAcknowledged] = useState(false)

  return (
    <main className="payment-page">
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="Payment notification">
          <img className="brand-mark" src="/payment-notice-mark.svg" alt="" aria-hidden="true" />
          <span>Payment notice</span>
        </a>
        <div className="notice-label"><CircleAlert size={15} strokeWidth={1.8} /> Illustrative · Unverified</div>
      </header>

      <div className="content-shell" id="top">
        <section className="intro" aria-labelledby="page-title">
          <div className="eyebrow"><span className="eyebrow-dot" /> PAYMENT NOTIFICATION</div>
          <h1 id="page-title">You&apos;ve received a<br className="desktop-break" /> payment notification</h1>
          <p className="intro-copy">This illustrative payment notification is addressed to Caitlin Gilbert. Review the payment details below; no real transfer is represented.</p>
        </section>

        <section className="receipt-card" aria-label="Payment summary">
          <div className="receipt-topline">
            <span className="receipt-kicker">PAYMENT SUMMARY</span>
            <span className="status-pill"><span className="status-dot" /> Awaiting verification</span>
          </div>
          <div className="amount-block">
            <span className="amount-label">Illustrative amount</span>
            <div className="amount">$5,000<span className="amount-cents">.00</span><span className="currency">USD</span></div>
          </div>
          <div className="people-grid">
            <Person initials="BJ" name="Bryan James" label="SENDER" tone="blue" />
            <div className="transfer-arrow" aria-hidden="true"><ArrowRight size={17} /></div>
            <Person initials="CG" name="Caitlin Gilbert" label="RECIPIENT" tone="sand" />
          </div>
          <div className="receipt-footer"><span><CircleAlert size={15} /> Transfer details are unverified</span><span>USD · US Dollar</span></div>
        </section>

        {!acknowledged ? (
          <>
            {!reviewOpen ? (
              <section className="details-card review-entry-card" aria-label="Review payment notification">
                <span className="section-eyebrow">FOR CAITLIN GILBERT</span>
                <h2 className="entry-title">Review this payment notification</h2>
                <p className="verification-lead">Review the payment details and acknowledge that you have reviewed this notification.</p>
                <button className="review-button" onClick={() => setReviewOpen(true)} aria-expanded={reviewOpen} aria-controls="payment-review">
                  Review Payment <ArrowUpRight size={17} />
                </button>
                <p className="button-caption">No sign-in or financial information is needed.</p>
              </section>
            ) : (
              <section className="details-card payment-details-card" id="payment-review" aria-labelledby="details-title">
                <div className="details-heading">
                  <div>
                    <span className="section-eyebrow">ILLUSTRATIVE DETAILS</span>
                    <h2 id="details-title">Payment summary</h2>
                  </div>
                  <div className="detail-icon" aria-hidden="true"><ArrowDownLeft size={19} /></div>
                </div>
                <table className="detail-table">
                  <thead><tr><th scope="col">Description</th><th scope="col">Details</th></tr></thead>
                  <tbody>
                    <tr><th scope="row">Sender</th><td>Bryan James</td></tr>
                    <tr><th scope="row">Recipient</th><td>Caitlin Gilbert</td></tr>
                    <tr><th scope="row">Bank</th><td>Monzo Bank <span className="illustrative-tag">Illustrative</span></td></tr>
                    <tr><th scope="row">Payment Amount</th><td>$5,000.00</td></tr>
                    <tr><th scope="row">Transaction Fee</th><td>$0.00</td></tr>
                    <tr className="total-row"><th scope="row">Total Amount</th><td>$5,000.00</td></tr>
                    <tr><th scope="row">Transfer Reference</th><td>#158626384</td></tr>
                    <tr><th scope="row">Payment Status</th><td><span className="unverified-label">Awaiting Verification</span></td></tr>
                  </tbody>
                </table>
                <p className="table-caption">Amounts and transfer details are illustrative and have not been independently verified.</p>
                <label className="review-checkbox-row">
                  <input type="checkbox" checked={hasReviewed} onChange={(event) => setHasReviewed(event.target.checked)} />
                  <span>I have reviewed these illustrative payment details.</span>
                </label>
                <button className="review-button" onClick={() => setAcknowledged(true)} disabled={!hasReviewed}>
                  Confirm Acknowledgement <ArrowUpRight size={17} />
                </button>
                <p className="button-caption">This acknowledgement is not a bank confirmation or proof of funds.</p>
              </section>
            )}
          </>
        ) : (
          <section className="details-card acknowledgement-card" aria-labelledby="acknowledgement-title" aria-live="polite">
            <div className="acknowledgement-icon"><Check size={22} strokeWidth={2.4} /></div>
            <span className="section-eyebrow">ACKNOWLEDGEMENT RECORDED</span>
            <h2 id="acknowledgement-title" className="acknowledgement-title">Thank You, Caitlin Gilbert</h2>
            <p className="acknowledgement-copy">You acknowledged reviewing this payment notification. This confirms your review only; transfer status remains unverified.</p>
            <dl className="acknowledgement-summary">
              <div><dt>Amount</dt><dd>$5,000.00</dd></div>
              <div><dt>Sender</dt><dd>Bryan James</dd></div>
              <div><dt>Reference</dt><dd>#158626384</dd></div>
              <div><dt>Acknowledgement</dt><dd><span className="recorded-label">Review acknowledged</span></dd></div>
              <div><dt>Transfer status</dt><dd>Not independently verified</dd></div>
            </dl>
            <div className="safety-note"><CircleAlert size={17} /><p>This acknowledgement records only that the recipient reviewed the notification. It does not confirm a transfer or receipt of funds.</p></div>
          </section>
        )}

        <aside className="funds-notice"><span className="notice-mark"><CircleAlert size={17} /></span><p><strong>Unofficial payment notification — this page does not establish that funds have been transferred or cleared.</strong> The information is illustrative, and the acknowledgement is held only in this page&apos;s React state.</p></aside>
      </div>

      <footer className="page-footer"><span>Payment notification · Unofficial</span><span>Never share banking credentials or one-time codes.</span></footer>
    </main>
  )
}

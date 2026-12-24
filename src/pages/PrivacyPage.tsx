import React from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { OFFICES, SITE } from '../data/content';
import './InnerPages.css';

const UPDATED = '5 December 2026';
const vizag = OFFICES.find(o => o.city === 'Visakhapatnam');

const PrivacyPage: React.FC = () => (
  <>
    <PageHero
      eyebrow="Legal"
      title={<>Privacy <span className="grad-text">policy</span></>}
      text={`How ${SITE.name} collects, uses and protects personal information when you visit our website or get in touch with us.`}
    />

    <section className="section" style={{ paddingTop: 20 }}>
      <div className="container narrow legal">
        <p className="legal-updated">Last updated: {UPDATED}</p>

        <h2>1. Who we are</h2>
        <p>
          This website is operated by {SITE.name} ("we", "us", "our"). We are responsible for the personal information
          described in this policy. You can contact us about privacy at{' '}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          {vizag && <> or by post at {vizag.address}</>}.
        </p>

        <h2>2. Information we collect</h2>
        <p>We only collect information you choose to send us, plus the basic technical data needed to run the site.</p>
        <ul>
          <li><strong>Contact and quote requests:</strong> your name, company, industry, email, phone number, the services you are interested in, project scope, budget, timeline, preferred meeting time and your message.</li>
          <li><strong>Job applications:</strong> your name, contact details, the role you are applying for, the details you enter in the form and the CV or resume you upload.</li>
          <li><strong>Newsletter sign-ups:</strong> your name, email address and industry or role.</li>
          <li><strong>Chat assistant:</strong> the messages you type into the chat on our website.</li>
          <li><strong>Technical data:</strong> your IP address and browser details, which our hosting provider processes to deliver pages, keep the service secure and limit abuse (for example, too many form submissions from one address).</li>
        </ul>

        <h2>3. How we use it</h2>
        <ul>
          <li>To reply to your enquiry, prepare a proposal or arrange a demo or meeting.</li>
          <li>To review your job application and contact you about it.</li>
          <li>To send you the updates you signed up for. You can unsubscribe at any time.</li>
          <li>To answer your questions through the chat assistant.</li>
          <li>To keep the website secure, prevent spam and fix problems.</li>
        </ul>
        <p>We do not sell your personal information, and we do not use it for automated decisions that have legal or similarly significant effects on you.</p>

        <h2>4. Legal basis</h2>
        <p>
          We process your information because you gave it to us for a specific purpose (your consent), because it is
          needed to take steps you asked for before entering a contract with us, or because we have a legitimate
          interest in running and protecting our business. Where the law requires consent, you can withdraw it at any
          time by emailing us.
        </p>

        <h2>5. Cookies and tracking</h2>
        <p>
          Our website does not use advertising or analytics cookies, and we do not track you across other websites.
          If we add analytics in the future, we will update this policy and ask for your consent where required.
        </p>

        <h2>6. Who we share it with</h2>
        <p>We share information only with service providers that help us run the website, and only as much as they need:</p>
        <ul>
          <li><strong>Hosting:</strong> Vercel, which hosts this website and processes requests to it.</li>
          <li><strong>Email:</strong> Google (Gmail / Google Workspace), which delivers form submissions to our team's inbox.</li>
          <li><strong>AI chat providers:</strong> Anthropic, Google (Gemini) or Groq, which generate replies to chat messages. Please do not enter sensitive personal information in the chat.</li>
        </ul>
        <p>We may also disclose information if required by law, or to protect our rights, our users or the public.</p>

        <h2>7. International transfers</h2>
        <p>
          We have teams in India and the USA, and our service providers may process data in other countries. When
          information is transferred across borders, we rely on the safeguards offered by our providers and applicable law.
        </p>

        <h2>8. How long we keep it</h2>
        <ul>
          <li>Enquiries and quote requests: as long as needed to respond and for our ongoing business relationship, then deleted.</li>
          <li>Job applications: up to 12 months after the role is filled, unless you ask us to delete them sooner or we hire you.</li>
          <li>Newsletter details: until you unsubscribe.</li>
          <li>Chat messages are not stored by us after the reply is sent.</li>
        </ul>

        <h2>9. Security</h2>
        <p>
          The website is served over HTTPS, forms are protected against spam and abuse, and access to submissions is
          limited to the team members who need it. No method of transmission or storage is completely secure, but we
          take reasonable steps to protect your information.
        </p>

        <h2>10. Your rights</h2>
        <p>
          Depending on where you live, including under India's Digital Personal Data Protection Act, the GDPR and US
          state privacy laws, you may have the right to access, correct or delete your personal information, to
          withdraw consent, to object to or restrict certain processing, and to receive a copy of your data. To make a
          request, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. We will respond within the time the law
          requires. You can also complain to your local data protection authority.
        </p>

        <h2>11. Children</h2>
        <p>Our website and services are for businesses and are not directed at children under 18. We do not knowingly collect their information.</p>

        <h2>12. Links to other sites</h2>
        <p>Our website links to other sites, such as LinkedIn, X and Instagram. Their own privacy policies apply when you visit them.</p>

        <h2>13. Changes to this policy</h2>
        <p>We may update this policy from time to time. The date at the top shows when it last changed.</p>

        <h2>14. Contact</h2>
        <p>
          Questions about this policy or your information? Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>,
          call <a href={SITE.phoneIndiaHref}>{SITE.phoneIndia}</a> (India) or <a href={SITE.phoneUSHref}>{SITE.phoneUS}</a> (USA),
          or use our <Link to="/contact">contact page</Link>.
        </p>
      </div>
    </section>
  </>
);

export default PrivacyPage;

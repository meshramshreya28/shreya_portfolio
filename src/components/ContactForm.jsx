'use client';

import { useState } from 'react';
import { site } from '@/data/site';
import { track } from '@/lib/track';

// A short enquiry: one question at a time, mostly taps, with a progress bar.
// At the end it opens WhatsApp (or email) with the answers already written,
// so it needs no server and nothing is stored on the site.
const questions = [
    { key: 'need', title: 'What do you need?', options: ['A new website', 'A website redesign', 'UI/UX design', 'SEO'] },
    { key: 'size', title: 'How big is the project?', options: ['A single page', 'A business website', 'An online store or web app'] },
    { key: 'when', title: 'When do you want to start?', options: ['As soon as possible', 'In the next month', 'Just exploring'] },
];

export default function ContactForm() {
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState({});
    const [name, setName] = useState('');
    const [note, setNote] = useState('');
    const total = questions.length + 1;
    const last = step === questions.length;

    const pick = (key, value) => {
        setAnswers((current) => ({ ...current, [key]: value }));
        setStep((current) => Math.min(questions.length, current + 1));
    };

    const text = [
        'Hi Shreya, I found you through your website.',
        `I need: ${answers.need || '-'}`,
        `Project: ${answers.size || '-'}`,
        `Start: ${answers.when || '-'}`,
        note.trim() && `Details: ${note.trim()}`,
        name.trim() && `My name is ${name.trim()}.`,
    ].filter(Boolean).join('\n');

    const whatsapp = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
    const email = `mailto:${site.email}?subject=${encodeURIComponent(`Project enquiry: ${answers.need || 'website'}`)}&body=${encodeURIComponent(text)}`;
    // Counts sent enquiries in Vercel Analytics, with the answers but never the name or details
    const sent = (via) => track('Enquiry sent', { via, need: answers.need || '-', size: answers.size || '-', when: answers.when || '-' });

    return (
        <div className="enquiry">
            <div className="enquiry-top">
                <span>Step {step + 1} of {total}</span>
                {step > 0 && <button type="button" className="enquiry-back" onClick={() => setStep(step - 1)}>Back</button>}
            </div>
            <div className="enquiry-bar" aria-hidden="true"><span style={{ transform: `scaleX(${(step + 1) / total})` }} /></div>

            {!last && (
                <fieldset key={questions[step].key} className="enquiry-step">
                    <legend>{questions[step].title}</legend>
                    <div className="enquiry-options">
                        {questions[step].options.map((option) => (
                            <button
                                key={option}
                                type="button"
                                className={answers[questions[step].key] === option ? 'is-on' : ''}
                                onClick={() => pick(questions[step].key, option)}
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                </fieldset>
            )}

            {last && (
                <div className="enquiry-step">
                    <p className="enquiry-title">Almost done. What should I call you?</p>
                    <label className="enquiry-field">
                        <span>Your name</span>
                        <input type="text" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" placeholder="Your name" />
                    </label>
                    <label className="enquiry-field">
                        <span>Anything else? (optional)</span>
                        <textarea rows={2} value={note} onChange={(event) => setNote(event.target.value)} placeholder="A link, an idea or a deadline" />
                    </label>
                    <div className="enquiry-send">
                        <a className="button" href={whatsapp} target="_blank" rel="noreferrer" onClick={() => sent('WhatsApp')}>Send on WhatsApp</a>
                        <a className="text-link" href={email} onClick={() => sent('Email')}>or send it by email</a>
                    </div>
                </div>
            )}
        </div>
    );
}
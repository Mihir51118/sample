import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: 'How far in advance should I book my event?',
    answer:
      'We recommend booking 3-6 months in advance for most events. However, for large-scale events like conferences or weddings during peak season, 8-12 months advance notice is ideal. We also accommodate last-minute requests based on availability.',
  },
  {
    question: 'What services are included in event planning packages?',
    answer:
      'Our packages include venue selection, vendor coordination, timeline creation, budget management, on-site coordination, and post-event wrap-up. We customize each package based on your specific needs and event type.',
  },
  {
    question: 'Do you handle both corporate and personal events?',
    answer:
      'Yes, we specialize in both corporate events (conferences, team building, product launches) and personal celebrations (weddings, anniversaries, milestone birthdays). Our team has expertise across all event types.',
  },
  {
    question: 'Can you work within my budget?',
    answer:
      'Absolutely. We work with a range of budgets and will create a customized plan that maximizes value while achieving your vision. During our initial consultation, we discuss your budget and provide transparent pricing.',
  },
  {
    question: 'What happens if I need to cancel or reschedule?',
    answer:
      'We understand that circumstances change. Our cancellation and rescheduling policies are outlined in your contract. We work closely with you and our vendors to minimize fees and find solutions that work for everyone.',
  },
  {
    question: 'Do you provide event insurance?',
    answer:
      'We carry liability insurance for our services and can recommend event insurance providers for additional coverage. We always prioritize safety and risk management in our planning process.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 bg-black text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-red-500 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-300">
            Everything you need to know about our services
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-red-500 rounded-xl overflow-hidden border border-red-700 hover:border-red-900 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-red-600 transition-colors"
              >
                <span className="font-semibold text-white text-lg pr-8">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`flex-shrink-0 text-white transition-transform duration-300 ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                  size={24}
                />
              </button>

              <div
                className={`transition-all duration-300 ease-in-out ${
                  openIndex === index
                    ? 'max-h-96 opacity-100'
                    : 'max-h-0 opacity-0 overflow-hidden'
                }`}
              >
                <div className="px-6 pb-5 text-white leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

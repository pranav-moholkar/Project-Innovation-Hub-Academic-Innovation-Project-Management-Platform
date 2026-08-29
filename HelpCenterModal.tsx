import React, { useState } from 'react';

interface HelpCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpCenterModal: React.FC<HelpCenterModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  if (!isOpen) return null;

  const faqs = [
    {
      q: 'How does the Faculty Rubric Evaluation work?',
      a: 'Faculty reviewers can evaluate project submissions in the Review Queue across 4 core dimensions: Technical Depth, Innovation, Methodology, and Feasibility. The system automatically computes a real-time composite score out of 10 and stores draft or submitted marks directly with reviewer feedback notes.'
    },
    {
      q: 'What are the 6 research phases tracked in APRS?',
      a: 'The academic lifecycle follows 6 structured phases: 1. Proposal, 2. Literature Review, 3. Mid-term Evaluation, 4. Data Collection & Testing, 5. Implementation, and 6. Final Defense. Progress bars visually show the milestone phase completion rate.'
    },
    {
      q: 'How do I submit a new research project?',
      a: 'Click the "+ New Project" button on the left sidebar. Enter your project title, department, abstract, phase, student leader, and research tags to register your repository in the APRS pipeline.'
    },
    {
      q: 'How can students request faculty mentors?',
      a: 'Use the "Request Mentor" link on the sidebar to trigger an advisor consultation request to faculty members in your corresponding department.'
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div
        id="modal-help-center"
        className="bg-white border border-[#e5e5e5] rounded-xl shadow-2xl w-full max-w-xl max-h-[85vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#e5e5e5] bg-[#f5f5f5] flex justify-between items-center">
          <div>
            <h3 className="text-[18px] font-bold text-[#0a0a0a]">APRS Help Center & Guidelines</h3>
            <p className="text-[12px] text-[#565555]">Academic Project Reporting System Documentation</p>
          </div>
          <button
            onClick={onClose}
            className="text-[#737686] hover:text-[#0a0a0a] p-1 rounded-md transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          <div className="p-4 bg-[#f5f5f5] rounded-xl border border-[#e5e5e5]">
            <h4 className="text-[14px] font-bold text-[#0a0a0a] mb-1">Academic Portal Support</h4>
            <p className="text-[13px] text-[#565555]">
              For urgent technical support or department quota inquiries, contact <span className="font-mono text-[#004ac6]">aprs-support@univ.edu</span> or visit Dean of Research (Office 402).
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-[13px] font-bold text-[#0a0a0a] uppercase tracking-wider">
              Frequently Asked Questions
            </h4>
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="border border-[#e5e5e5] rounded-lg overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full px-4 py-3 text-left font-medium text-[14px] text-[#0a0a0a] flex justify-between items-center bg-white hover:bg-[#f9f9f9]"
                  >
                    <span>{faq.q}</span>
                    <span className="material-symbols-outlined text-[18px] text-[#737686]">
                      {isOpen ? 'expand_less' : 'expand_more'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 text-[13px] text-[#565555] bg-white border-t border-[#e5e5e5]/50 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-[#e5e5e5] bg-[#f5f5f5] flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#0a0a0a] text-white rounded-lg text-[13px] font-medium hover:bg-[#171717] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

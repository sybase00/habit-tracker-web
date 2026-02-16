import { useState } from 'react';

interface OnboardingPageProps {
  onComplete: (name: string, birthday: string) => void;
}

export default function OnboardingPage({ onComplete }: OnboardingPageProps) {
  const [name, setName] = useState('');
  const [birthday, setBirthday] = useState('');

  const canSubmit = name.trim().length > 0;

  return (
    <div className="min-h-screen bg-off-white flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-sm space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-semibold text-dark-charcoal">
            Welcome
          </h1>
          <p className="text-muted-charcoal">
            Let's set up your habit tracker
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-dark-charcoal mb-2">
              What's your name?
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              maxLength={30}
              className="w-full px-4 py-3 rounded-xl bg-warm-gray text-dark-charcoal placeholder-medium-gray outline-none focus:ring-2 focus:ring-warm-beige transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-charcoal mb-2">
              Birthday (optional)
            </label>
            <input
              type="date"
              value={birthday}
              onChange={(e) => setBirthday(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-warm-gray text-dark-charcoal outline-none focus:ring-2 focus:ring-warm-beige transition-all"
            />
            <p className="text-xs text-medium-gray mt-1">
              Used for the Life in Months visualization
            </p>
          </div>
        </div>

        <button
          onClick={() => canSubmit && onComplete(name.trim(), birthday)}
          disabled={!canSubmit}
          className={`w-full py-3 rounded-xl font-medium transition-all duration-200 ${
            canSubmit
              ? 'bg-warm-beige text-white hover:opacity-90'
              : 'bg-light-gray text-medium-gray cursor-not-allowed'
          }`}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}

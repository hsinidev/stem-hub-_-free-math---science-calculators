// FIX: Replaced JSX syntax with React.createElement calls to make it valid TypeScript.
// The .ts file extension does not support JSX, which was causing parsing errors.
import React from 'react';
import type { StaticContent } from '../types';

export const staticContent: Record<string, StaticContent> = {
  about: {
    title: 'About Us',
    content: React.createElement(React.Fragment, null,
      React.createElement('p', null,
        'Welcome to Financial Calculators at calculator.doodax.com. Our mission is to provide free, simple, and accurate financial tools to help you make informed decisions about your finances.'
      ),
      React.createElement('p', null,
        "Whether you're planning for a new home, a car, or a personal loan, our calculators are designed to give you a clear picture of your potential payments, interest costs, and overall loan amortization."
      ),
      React.createElement('p', null,
        'This project was built by HSINI MOHAMED as a demonstration of modern web development techniques using React, TypeScript, and Tailwind CSS.'
      )
    ),
  },
  guide: {
    title: 'How to Use Our Loan Calculator',
    content: React.createElement(React.Fragment, null,
      React.createElement('p', null, 'Using our loan calculator is straightforward. Here’s a quick guide to get you started:'),
      React.createElement('ol', null,
        React.createElement('li', null,
          React.createElement('strong', null, 'Principal Amount ($):'), ' Enter the total amount of money you want to borrow. This is the initial size of your loan.'
        ),
        React.createElement('li', null,
          React.createElement('strong', null, 'Annual Interest Rate (%):'), ' Input the annual interest rate for the loan. For example, if the rate is 5.5%, enter "5.5".'
        ),
        React.createElement('li', null,
          React.createElement('strong', null, 'Loan Term (Years):'), ' Specify the duration of the loan in years. Common terms are 15, 20, or 30 years for mortgages, or 3 to 7 years for auto loans.'
        )
      ),
      React.createElement('p', null,
        "Once you've entered all the details, click the \"Calculate\" button. The results will appear on the right, showing your estimated monthly payment, the total interest you'll pay over the life of the loan, and the total amount you'll have paid back (principal + interest)."
      )
    ),
  },
  'privacy-policy': {
    title: 'Privacy Policy',
    content: React.createElement('p', null, 'This is a placeholder for the Privacy Policy. We are committed to protecting your privacy. We do not collect any personal information from our users as all calculations are performed locally on your device.'),
  },
  'terms-of-service': {
    title: 'Terms of Service',
    content: React.createElement('p', null, 'This is a placeholder for the Terms of Service. By using this website, you agree to our terms. The information provided by our calculators is for estimation purposes only and should not be considered financial advice.'),
  },
  dmca: {
    title: 'DMCA',
    content: React.createElement('p', null, 'This is a placeholder for the DMCA policy. If you believe any content on this site infringes on your copyright, please contact us at hsini.web@gmail.com with the necessary information.'),
  },
};

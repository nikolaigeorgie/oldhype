export default class Fixtures {
  static getGenderAbbreviations() {
    return ['Choose One', 'Male', 'Female'];
  }

  static getContactUsSubjects() {
    return ['Choose One', 'General', 'Bug Report', 'Order Issue'];
  }

  static getStateAbbreviations() {
    return [
      'AL',
      'AK',
      'AZ',
      'AR',
      'CA',
      'CO',
      'CT',
      'DE',
      'FL',
      'GA',
      'HI',
      'ID',
      'IL',
      'IN',
      'IA',
      'KS',
      'KY',
      'LA',
      'ME',
      'MD',
      'MA',
      'MI',
      'MN',
      'MS',
      'MO',
      'MT',
      'NE',
      'NV',
      'NH',
      'NJ',
      'NM',
      'NY',
      'NC',
      'ND',
      'OH',
      'OK',
      'OR',
      'PA',
      'RI',
      'SC',
      'SD',
      'TN',
      'TX',
      'UT',
      'VT',
      'VA',
      'WA',
      'WV',
      'WI',
      'WY',
    ];
  }

  static getStripePayoutInformation() {
    return [
      'Cashing out is easy. You can cash out to a bank account for $0.25, or to a debit card for 1.5% instantly.',
      'Your pending balance is the total cost of the items that are yet to be approved by our authenticators.',
      'Your available balance is the total cost of the items that have been approved, and can be withdrawn.',
    ];
  }

  static getSellerSignUpInformation() {
    return [
      {
        animation: 0,
        header: 'Become a Seller',
        body:
          'All of our sellers go through a multi-step quality process in order to maintain the top selling experience to our clients.',
        showDisclaimer: true,
      },
      {
        animation: 1,
        header: 'Secure Transactions',
        body:
          'Sellers can cash out immediately to their debit card for half of the % of our competition.',
      },
      {
        animation: 2,
        header: 'Internet Analytics',
        body:
          'Gain access to seller insights and realtime custom API data, all in one seller dashboard.',
      },
    ];
  }

  static getSellerInReviewInformation() {
    return {
      animation: 3,
      header: 'In Review',
      body:
        'We are currently reviewing your submission, and will get back to you shortly.',
    };
  }
}

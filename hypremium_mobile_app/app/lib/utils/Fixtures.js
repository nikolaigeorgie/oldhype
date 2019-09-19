export default class Fixtures {
  static getGenderAbbreviations() {
    return [
      {
        id: 0,
        value: 'Choose One',
        label: 'Choose One',
      },
      {
        id: 1,
        value: 'Male',
        label: 'Male',
      },
      {
        id: 2,
        value: 'Female',
        label: 'Female',
      },
    ];
  }

  static getContactUsSubjects() {
    return [
      {
        id: 0,
        value: 'Choose One',
        label: 'Choose One',
      },
      {
        id: 1,
        value: 'General',
        label: 'General',
      },
      {
        id: 2,
        value: 'Bug Report',
        label: 'Bug Report',
      },
      {
        id: 3,
        value: 'Order Issue',
        label: 'Order Issue',
      },
    ];
  }

  static getStateAbbreviations() {
    return [
      {
        id: 0,
        value: 'AL',
        label: 'AL',
      },
      {
        id: 1,
        value: 'AK',
        label: 'AK',
      },
      {
        id: 2,
        value: 'AZ',
        label: 'AZ',
      },
      {
        id: 3,
        value: 'AR',
        label: 'AR',
      },
      {
        id: 4,
        value: 'CA',
        label: 'CA',
      },
      {
        id: 5,
        value: 'CO',
        label: 'CO',
      },
      {
        id: 6,
        value: 'CT',
        label: 'CT',
      },
      {
        id: 7,
        value: 'DE',
        label: 'DE',
      },
      {
        id: 8,
        value: 'FL',
        label: 'FL',
      },
      {
        id: 9,
        value: 'GA',
        label: 'GA',
      },
      {
        id: 10,
        value: 'HI',
        label: 'HI',
      },
      {
        id: 11,
        value: 'ID',
        label: 'ID',
      },
      {
        id: 12,
        value: 'IL',
        label: 'IL',
      },
      {
        id: 13,
        value: 'IN',
        label: 'IN',
      },
      {
        id: 14,
        value: 'IN',
        label: 'IN',
      },
      {
        id: 15,
        value: 'IA',
        label: 'IA',
      },
      {
        id: 16,
        value: 'KS',
        label: 'KS',
      },
      {
        id: 17,
        value: 'KY',
        label: 'KY',
      },
      {
        id: 18,
        value: 'LA',
        label: 'LA',
      },
      {
        id: 19,
        value: 'ME',
        label: 'ME',
      },
      {
        id: 20,
        value: 'MD',
        label: 'MD',
      },
      {
        id: 21,
        value: 'MA',
        label: 'MA',
      },
      {
        id: 22,
        value: 'MI',
        label: 'MI',
      },
      {
        id: 23,
        value: 'MN',
        label: 'MN',
      },
      {
        id: 24,
        value: 'MS',
        label: 'MS',
      },
      {
        id: 25,
        value: 'MO',
        label: 'MO',
      },
      {
        id: 26,
        value: 'MT',
        label: 'MT',
      },
      {
        id: 27,
        value: 'NE',
        label: 'NE',
      },
      {
        id: 28,
        value: 'NV',
        label: 'NV',
      },
      {
        id: 29,
        value: 'NH',
        label: 'NH',
      },
      {
        id: 30,
        value: 'NJ',
        label: 'NJ',
      },
      {
        id: 31,
        value: 'NM',
        label: 'NM',
      },
      {
        id: 32,
        value: 'NY',
        label: 'NY',
      },
      {
        id: 33,
        value: 'NC',
        label: 'NC',
      },
      {
        id: 34,
        value: 'ND',
        label: 'ND',
      },
      {
        id: 35,
        value: 'OH',
        label: 'OH',
      },
      {
        id: 36,
        value: 'OK',
        label: 'OK',
      },
      {
        id: 37,
        value: 'OR',
        label: 'OR',
      },
      {
        id: 38,
        value: 'PA',
        label: 'PA',
      },
      {
        id: 39,
        value: 'RI',
        label: 'RI',
      },
      {
        id: 40,
        value: 'SC',
        label: 'SC',
      },
      {
        id: 41,
        value: 'SD',
        label: 'SD',
      },
      {
        id: 42,
        value: 'TN',
        label: 'TN',
      },
      {
        id: 43,
        value: 'TX',
        label: 'TX',
      },
      {
        id: 44,
        value: 'UT',
        label: 'UT',
      },
      {
        id: 45,
        value: 'VT',
        label: 'VT',
      },
      {
        id: 46,
        value: 'VA',
        label: 'VA',
      },
      {
        id: 47,
        value: 'WA',
        label: 'WA',
      },
      {
        id: 48,
        value: 'WV',
        label: 'WV',
      },
      {
        id: 49,
        value: 'WI',
        label: 'WI',
      },
      {
        id: 50,
        value: 'WY',
        label: 'WY',
      },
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
        header: 'Instant Analytics',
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

  static getMinutesForGraph() {
    return [
      { key: '10 mins' },
      { key: '20 mins' },
      { key: '30 mins' },
      { key: '40 mins' },
      { key: '50 mins' },
      { key: '60 mins' },
    ];
  }

  static getHoursForGraph() {
    return [
      { key: '12 am' },
      { key: '4 am' },
      { key: '8 am' },
      { key: '12 pm' },
      { key: '4 pm' },
      { key: '8 pm' },
      { key: '10 pm' },
    ];
  }

  static getDaysForGraph() {
    return [
      { key: 'Mon' },
      { key: 'Tue' },
      { key: 'Wen' },
      { key: 'Thu' },
      { key: 'Fri' },
      { key: 'Sat' },
      { key: 'Sun' },
    ];
  }

  static getWeeksForGraph() {
    return [
      { key: 'Oct' },
      { key: 'Dec' },
      { key: 'Feb' },
      { key: 'Apr' },
      { key: 'Jun' },
      { key: 'Aug' },
    ];
  }

  static getMonthsForGraph() {
    return [
      { key: 'Oct' },
      { key: 'Dec' },
      { key: 'Feb' },
      { key: 'Apr' },
      { key: 'Jun' },
      { key: 'Aug' },
    ];
  }

  static getDummyPriceGraphData() {
    return {
      data: [
        { date: new Date(2016, 12, 1), price: 523.5, index: 1 },
        { date: new Date(2016, 12, 2), price: 674.99, index: 2 },
        { date: new Date(2016, 12, 3), price: 623.5, index: 3 },
        { date: new Date(2016, 12, 4), price: 692.12, index: 4 },
        { date: new Date(2016, 12, 5), price: 600.12, index: 5 },
        { date: new Date(2016, 12, 6), price: 720.5, index: 6 },
        { date: new Date(2016, 12, 7), price: 702.5, index: 7 },
        { date: new Date(2016, 12, 8), price: 800.99, index: 8 },
        { date: new Date(2016, 12, 9), price: 923.5, index: 9 },
        { date: new Date(2016, 12, 10), price: 960.12, index: 10 },
        { date: new Date(2016, 12, 11), price: 930.12, index: 11 },
        { date: new Date(2016, 12, 12), price: 990.5, index: 12 },
        { date: new Date(2016, 12, 13), price: 1002.5, index: 13 },
        { date: new Date(2016, 12, 14), price: 1200.99, index: 14 },
        { date: new Date(2016, 12, 15), price: 1140.5, index: 15 },
        { date: new Date(2016, 12, 16), price: 990.12, index: 16 },
        { date: new Date(2016, 12, 17), price: 920.12, index: 17 },
        { date: new Date(2016, 12, 18), price: 800.5, index: 18 },
        { date: new Date(2016, 12, 19), price: 820.5, index: 19 },
        { date: new Date(2016, 12, 20), price: 801.99, index: 20 },
        { date: new Date(2016, 12, 21), price: 759.5, index: 21 },
        { date: new Date(2016, 12, 22), price: 643.12, index: 22 },
        { date: new Date(2016, 12, 23), price: 659.12, index: 23 },
        { date: new Date(2016, 12, 24), price: 702.5, index: 24 },
        { date: new Date(2016, 12, 25), price: 701.5, index: 25 },
        { date: new Date(2016, 12, 26), price: 720.99, index: 26 },
        { date: new Date(2016, 12, 27), price: 630.5, index: 27 },
        { date: new Date(2016, 12, 28), price: 598.12, index: 28 },
        { date: new Date(2016, 12, 29), price: 650.12, index: 29 },
        { date: new Date(2016, 12, 30), price: 702.5, index: 30 },
      ],
      max: { price: 1200.99 },
      min: { price: 523.5 },
    };
  }
}

import { BetaAnalyticsDataClient } from '@google-analytics/data';

const analyticsDataClient = new BetaAnalyticsDataClient({
  credentials: {
    client_email: process.env.GOOGLE_ANALYTICS_CLIENT_EMAIL,
    private_key: process.env.GOOGLE_ANALYTICS_PRIVATE_KEY?.split(String.raw`\n`).join('\n'),
  },
});

export async function getTotalPageViews() {
  try {
    const [response] = await analyticsDataClient.runReport({
      property: `properties/${process.env.GOOGLE_ANALYTICS_PROPERTY_ID}`,
      dateRanges: [
        {
          startDate: '30daysAgo',
          endDate: 'today',
        },
      ],
      metrics: [
        {
          name: 'screenPageViews',
        },
      ],
    });

    const totalViews = response.rows?.[0]?.metricValues?.[0]?.value || '0';
    return parseInt(totalViews);
  } catch (error) {
    console.error('Error fetching Google Analytics data:', error);
    return 0;
  }
}
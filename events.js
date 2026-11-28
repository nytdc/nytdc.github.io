/* ==========================================================
   NYTDC EVENTS
   Add or edit events here. The website reads this list automatically.

   date:       YYYY-MM-DD. Events move to "Past" once their date passes.
   thumbnail:  photo file name (e.g. 'youth.jpeg'), or null for a plain cover.
   ta:         Tamil text, or null to show English.
   formUrl:    registration link for upcoming events, or null.
   recapUrl:   recap link for past events, or null.
   ========================================================== */

const EVENTS = [
    {
        title: { en: 'NYTDC Community Forum', ta: null },
        date: '2026-01-31',
        category: 'Community',
        time: '2:30 PM – 5:30 PM',
        location: 'Trinity Lutheran Church, Staten Island, NY',
        description: {
            en: 'Our first public forum: we discussed our vision for the Tamil Community Center, upcoming events, and how you can get involved.',
            ta: null
        },
        thumbnail: 'youth.jpeg',
        formUrl: null,
        recapUrl: null
    },
    {
        title: { en: 'NYTDC Talk - Womens Health', ta: null },
        date: '2026-03-22',
        category: 'Virtual Talk',
        time: '7-8PM',
        location: 'Zoom',
        description: {
            en: 'Conversation on Womens Health w/ Guest Speaker Dr. Kamalini Asirwatham, MD',
            ta: null
        },
        thumbnail: 'talk1.jpeg',
        formUrl: null,
        recapUrl: null
    },
    {
        title: { en: 'En Thozhi - Womens Social', ta: null },
        date: '2026-05-09',
        category: 'Social',
        time: '7-8PM',
        location: 'Bethany Lutheran Brethren Church, Staten Island, NY',
        description: {
            en: 'Evening of connection, conversation and community.',
            ta: null
        },
        thumbnail: 'thozhi.jpeg',
        formUrl: null,
        recapUrl: null
    },
    {
        title: { en: 'High School Application Info Session', ta: null },
        date: '2026-06-05',
        category: 'Education',
        time: '5PM',
        location: 'Staten Island, NY',
        description: {
            en: 'High school application info session for 6th and 7th graders!',
            ta: null
        },
        thumbnail: 'hs.jpeg',
        formUrl: null,
        recapUrl: null
    },
    {
        title: { en: 'College Fair', ta: null },
        date: '2026-10-10',
        category: 'Education',
        time: '5PM',
        location: 'Zoom',
        description: {
            en: 'Virtual information session for college applications.',
            ta: null
        },
        thumbnail: 'college.jpeg',
        formUrl: null,
        recapUrl: null
    },
    {
        // UPCOMING
        title: { en: 'Tamil Health & Research Expo', ta: null },
        date: '2026-11-28',
        category: 'Health Fair',
        time: '1:30 PM - 4:00 PM',
        location: 'Bethany Lutheran Brethren Church, Staten Island, NY',
        description: {
            en: 'Hands-on activities, health education, and meet healthcare professionals.',
            ta: null
        },
        thumbnail: 'health-expo.png',
        formUrl: null,
        recapUrl: null
    }
];

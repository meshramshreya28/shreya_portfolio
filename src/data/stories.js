// What each project page shows, in the order of the page. The names, roles and links come from site.js.
// `hero` is the big picture at the top. `crop` says which part of it the small window on the home page shows
// (left, top and width, from 0 to 1), so the window can grow into it without a jump.
export const stories = {
    'watch-inc': {
        hero: { src: '/work/watch-inc-hero.webp', size: [2000, 1116], focus: [50, 50], crop: [0.3, 0.0448, 0.4] },
        built: [
            'A showcase where every watch has its own scene',
            'A page for each of the six watches',
            'A stone picker and a waitlist',
            'A static site, with no server to slow it down',
        ],
        choices: {
            title: 'Six stones, six places',
            text: 'Pick a watch to see the place I gave it.',
            items: [
                { name: 'Overflow', note: 'Citrine', src: '/work/watch-overflow.webp' },
                { name: 'Cherish', note: 'Rose quartz', src: '/work/watch-cherish.webp' },
                { name: 'Hush', note: 'Amethyst', src: '/work/watch-hush.webp' },
                { name: 'Ascent', note: "Tiger's eye", src: '/work/watch-ascent.webp' },
                { name: 'Wildfire', note: 'Sunstone', src: '/work/watch-wildfire.webp' },
                { name: 'Cadence', note: 'Sodalite', src: '/work/watch-cadence.webp' },
            ],
        },
        pair: [
            { src: '/work/watch-ritual.webp', size: [1400, 1050], alt: 'Hush watch with a purple amethyst dial beside a raw amethyst stone' },
            { src: '/work/watch-wrist.webp', size: [1200, 900], alt: 'Cadence watch with a blue sodalite dial on a wrist' },
        ],
    },
    suko: {
        hero: { src: '/work/suko-hero.webp', size: [2000, 1490], focus: [50, 18], crop: [0.2409, 0.0524, 0.5645] },
        built: [
            'Shopping by moment, from the boardroom to after hours',
            'A personal styling page',
            'A wishlist, coupons and a UPI checkout',
            'An admin panel for products, stock and orders',
        ],
        choices: {
            title: 'Shop by moment',
            text: 'People choose the moment first, then the clothes.',
            items: [
                { name: 'Boardroom', src: '/work/suko-boardroom.webp', focus: '74% 30%' },
                { name: 'Founder', src: '/work/suko-founder.webp', focus: '83% 20%' },
                { name: 'Presentation', src: '/work/suko-presentation.webp', focus: '75% 25%' },
                { name: 'After hours', src: '/work/suko-after-hours.webp', focus: '80% 30%' },
                { name: 'Essentials', src: '/work/suko-essentials.webp', focus: '77% 30%' },
            ],
        },
        pair: [
            { src: '/work/suko-styling.webp', size: [1400, 933], alt: 'A stylist adjusting a dark tailored blazer in the SUKO studio' },
            { src: '/work/suko-button.webp', size: [1400, 788], alt: 'Close view of an engraved metal button on a black blazer' },
        ],
    },
    form6: {
        screen: '88% 50%', // the part of the screenshot that phones show
        hero: { src: '/work/form6-hero.webp', size: [2000, 1152], focus: [86, 88], crop: [0.5146, 0, 0.4608] },
        built: [
            'Two clear choices on the first screen: CORE and PRIME',
            'A page for each of the four health goals',
            'Product pages with pack sizes, ingredients and comparisons',
            'A wishlist, a cart and a subscription page',
            'A light and a dark theme',
        ],
        choices: {
            title: 'Four goals, four colours',
            text: 'People start with what they want to improve.',
            items: [
                { name: 'Sleep', note: 'Magnesium', src: '/work/form6-sleep.webp', focus: '76.5% 50%' },
                { name: 'Heart', note: 'Omega 3', src: '/work/form6-heart.webp', focus: '72.6% 45%' },
                { name: 'Bone', note: 'D3 + K2', src: '/work/form6-bone.webp', focus: '73% 50%' },
                { name: 'Daily', note: 'Multivitamin', src: '/work/form6-daily.webp', focus: '76.5% 50%' },
            ],
        },
        pair: [
            { src: '/work/form6-dark.webp', size: [1400, 928], alt: 'FORM6 CORE Magnesium box on dark stone' },
            { src: '/work/form6-body.webp', size: [1200, 908], alt: 'Glowing human figure from the FORM6 health goals page' },
        ],
    },
};
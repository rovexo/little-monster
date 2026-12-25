// The cut: seconds in the film, and from where in which recording.
const LENGTH = 28;
const OPEN = { click: 2, from: 0, zoom: 3.9, scale: 2.1, focus: [330, 470], before: 'A perfectly ordinary web page.', after: 'Not any more.' };
const KING = [430, 960];
const CUT = [
  { at: 0, kind: 'open' },
  { at: 6, wipe: true, scene: 'swing', from: 55.6, zoom: [1.9, 2.1], focus: [1230, 420], labels: [[0.15, 3, 'It builds itself a swing.']] },
  { at: 9, scene: 'swing', from: 62.4, zoom: [2.1, 1.9], focus: [1230, 450], labels: [[0, 3, 'It is not a good swing.']] },
  { at: 12, wipe: true, scene: 'letter', from: 1.7, zoom: [1.7, 2.1], focus: [100, 430], light: true, labels: [[0.15, 3, 'It hangs from your headings.']] },
  { at: 15, wipe: true, scene: 'break', from: 1.7, zoom: [1, 1.04], focus: [960, 540], labels: [[0.15, 3.5, 'It breaks things.']] },
  { at: 18.5, scene: 'break', from: 22.6, zoom: [1.04, 1], focus: [960, 540], labels: [[0.1, 2.5, 'It mends them. More or less.']] },
  { at: 21, wipe: true, scene: 'dress', from: 0.8, zoom: [2.2, 2.6], focus: KING, labels: [[0.15, 3, 'It thinks it is the king.']] },
  { at: 24, wipe: true, kind: 'end' },
];
const PLAN = { drums: [2, 24], lift: 12, end: 24, clicks: [2], hits: [6, 12, 15, 21] };

/** 'MM-DD HH:MM' 형식(미국 서부 시간)을 다루는 도우미. 사건은 2026년 12월 17~19일에 걸쳐 있습니다. */
const ORIGIN = Date.UTC(2026, 11, 17, 20, 0);

export const minutesFromStart = (t: string) => {
  const [md, hm] = t.split(' ');
  const [month, day] = md.split('-').map(Number);
  const [hour, minute] = hm.split(':').map(Number);
  return (Date.UTC(2026, month - 1, day, hour, minute) - ORIGIN) / 60000;
};

export const spokenTime = (t: string) => {
  const [md, hm] = t.split(' ');
  const day = Number(md.split('-')[1]);
  const [hour, minute] = hm.split(':').map(Number);
  const part = hour < 6 ? '새벽' : hour < 12 ? '오전' : hour < 18 ? '오후' : hour < 20 ? '저녁' : '밤';
  const h = hour % 12 === 0 ? 12 : hour % 12;
  return `${day}일 ${part} ${h}:${String(minute).padStart(2, '0')}`;
};

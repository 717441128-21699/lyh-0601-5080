export interface TimeSlot {
  id: string;
  teacherId: string;
  date: string;
  startTime: string;
  endTime: string;
  isBooked: boolean;
}

export interface Booking {
  id: string;
  studentId: string;
  studentName: string;
  teacherId: string;
  teacherName: string;
  timeSlotId: string;
  date: string;
  startTime: string;
  endTime: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
}

export interface TrainingRecord {
  id: string;
  bookingId: string;
  studentName: string;
  content: string;
  homework: string;
  studentPerformance: number;
  date: string;
}

export const timeSlots: TimeSlot[] = [
  { id: 'ts1', teacherId: 't1', date: '2026-06-14', startTime: '09:00', endTime: '10:00', isBooked: false },
  { id: 'ts2', teacherId: 't1', date: '2026-06-14', startTime: '10:30', endTime: '11:30', isBooked: true },
  { id: 'ts3', teacherId: 't1', date: '2026-06-14', startTime: '14:00', endTime: '15:00', isBooked: false },
  { id: 'ts4', teacherId: 't1', date: '2026-06-15', startTime: '09:00', endTime: '10:00', isBooked: false },
  { id: 'ts5', teacherId: 't1', date: '2026-06-15', startTime: '14:00', endTime: '15:00', isBooked: true },
  { id: 'ts6', teacherId: 't2', date: '2026-06-14', startTime: '10:00', endTime: '11:00', isBooked: false },
  { id: 'ts7', teacherId: 't2', date: '2026-06-14', startTime: '14:00', endTime: '15:00', isBooked: false },
  { id: 'ts8', teacherId: 't2', date: '2026-06-15', startTime: '09:00', endTime: '10:00', isBooked: true },
  { id: 'ts9', teacherId: 't2', date: '2026-06-15', startTime: '15:00', endTime: '16:00', isBooked: false },
  { id: 'ts10', teacherId: 't3', date: '2026-06-14', startTime: '11:00', endTime: '12:00', isBooked: false },
  { id: 'ts11', teacherId: 't3', date: '2026-06-14', startTime: '15:00', endTime: '16:00', isBooked: true },
  { id: 'ts12', teacherId: 't3', date: '2026-06-15', startTime: '10:00', endTime: '11:00', isBooked: false },
  { id: 'ts13', teacherId: 't4', date: '2026-06-14', startTime: '09:00', endTime: '10:00', isBooked: true },
  { id: 'ts14', teacherId: 't4', date: '2026-06-14', startTime: '13:00', endTime: '14:00', isBooked: false },
  { id: 'ts15', teacherId: 't4', date: '2026-06-15', startTime: '11:00', endTime: '12:00', isBooked: false },
];

export const bookings: Booking[] = [
  {
    id: 'b1',
    studentId: 's1',
    studentName: '林晓声',
    teacherId: 't1',
    teacherName: '赵声远',
    timeSlotId: 'ts2',
    date: '2026-06-14',
    startTime: '10:30',
    endTime: '11:30',
    status: 'confirmed',
  },
  {
    id: 'b2',
    studentId: 's1',
    studentName: '林晓声',
    teacherId: 't4',
    teacherName: '李婉清',
    timeSlotId: 'ts13',
    date: '2026-06-14',
    startTime: '09:00',
    endTime: '10:00',
    status: 'confirmed',
  },
];

export const trainingRecords: TrainingRecord[] = [
  {
    id: 'tr1',
    bookingId: 'b-prev1',
    studentName: '林晓声',
    content: '本次课程重点练习了有声书的叙述节奏和情感转换。学员在长句的气息控制方面有明显进步，但在段落衔接的自然度上还需要加强。',
    homework: '1. 练习《故乡的秋》全文录制，注意段落间的呼吸节奏\n2. 每天进行5分钟的腹式呼吸训练\n3. 收听专业有声书作品并模仿其节奏感',
    studentPerformance: 82,
    date: '2026-06-12',
  },
  {
    id: 'tr2',
    bookingId: 'b-prev2',
    studentName: '张明辉',
    content: '本节课聚焦广告配音的声线塑造和品牌调性匹配。学员对快节奏广告的适应能力较好，但情感层次还需丰富。',
    homework: '1. 练习3段不同风格的品牌广告\n2. 录制一段30秒的品牌宣言\n3. 观察日常生活中的广告配音并做笔记',
    studentPerformance: 78,
    date: '2026-06-11',
  },
];

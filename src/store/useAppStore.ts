import { create } from 'zustand';
import { currentStudent, type Student } from '@/data/students';
import { practiceRecords, type PracticeRecord } from '@/data/records';
import { bookings, type Booking } from '@/data/bookings';
import { timeSlots, type TimeSlot } from '@/data/bookings';
import { trainingRecords, type TrainingRecord } from '@/data/bookings';

interface AppState {
  student: Student;
  records: PracticeRecord[];
  bookings: Booking[];
  timeSlots: TimeSlot[];
  trainingRecords: TrainingRecord[];
  currentRole: 'student' | 'teacher';
  isRecording: boolean;
  analysisResult: PracticeRecord | null;
  updateStudent: (data: Partial<Student>) => void;
  setRole: (role: 'student' | 'teacher') => void;
  setIsRecording: (val: boolean) => void;
  setAnalysisResult: (result: PracticeRecord | null) => void;
  addBooking: (booking: Booking) => void;
  bookTimeSlot: (slotId: string) => void;
  addTrainingRecord: (record: TrainingRecord) => void;
  addRecord: (record: PracticeRecord) => void;
  addTimeSlot: (slot: TimeSlot) => void;
}

export const useAppStore = create<AppState>((set) => ({
  student: currentStudent,
  records: practiceRecords,
  bookings: bookings,
  timeSlots: timeSlots,
  trainingRecords: trainingRecords,
  currentRole: 'student',
  isRecording: false,
  analysisResult: null,

  updateStudent: (data) =>
    set((state) => ({ student: { ...state.student, ...data } })),

  setRole: (role) => set({ currentRole: role }),

  setIsRecording: (val) => set({ isRecording: val }),

  setAnalysisResult: (result) => set({ analysisResult: result }),

  addBooking: (booking) =>
    set((state) => ({ bookings: [...state.bookings, booking] })),

  bookTimeSlot: (slotId) =>
    set((state) => ({
      timeSlots: state.timeSlots.map((ts) =>
        ts.id === slotId ? { ...ts, isBooked: true } : ts
      ),
    })),

  addTrainingRecord: (record) =>
    set((state) => ({ trainingRecords: [...state.trainingRecords, record] })),

  addRecord: (record) =>
    set((state) => ({ records: [record, ...state.records] })),

  addTimeSlot: (slot) =>
    set((state) => ({ timeSlots: [...state.timeSlots, slot] })),
}));

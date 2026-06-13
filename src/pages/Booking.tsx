import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { teachers } from '@/data/teachers';
import { SoundWave, StarRating } from '@/components/Shared';
import { Calendar, Clock, CheckCircle2, X, ChevronLeft, ChevronRight, User, DollarSign } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const WEEK_DATES = ['2026-06-14', '2026-06-15'];

function formatDateLabel(dateStr: string) {
  const d = new Date(dateStr);
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  return `${d.getMonth() + 1}月${d.getDate()}日 ${weekdays[d.getDay()]}`;
}

export default function Booking() {
  const { timeSlots, addBooking, bookTimeSlot } = useAppStore();
  const [selectedTeacherId, setSelectedTeacherId] = useState<string | null>(null);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const selectedTeacher = teachers.find((t) => t.id === selectedTeacherId) ?? null;
  const teacherSlots = timeSlots.filter((ts) => ts.teacherId === selectedTeacherId);
  const slotsByDate = WEEK_DATES.map((date) => ({
    date,
    slots: teacherSlots.filter((ts) => ts.date === date),
  }));
  const selectedSlot = timeSlots.find((ts) => ts.id === selectedSlotId) ?? null;

  function handleSelectTeacher(id: string) {
    setSelectedTeacherId(id);
    setSelectedSlotId(null);
    setShowConfirm(false);
    setShowSuccess(false);
  }

  function handleSelectSlot(slotId: string) {
    setSelectedSlotId(slotId);
    setShowConfirm(true);
  }

  function handleConfirm() {
    if (!selectedTeacher || !selectedSlot) return;
    const student = useAppStore.getState().student;
    addBooking({
      id: `b-${Date.now()}`,
      studentId: student.id,
      studentName: student.name,
      teacherId: selectedTeacher.id,
      teacherName: selectedTeacher.name,
      timeSlotId: selectedSlot.id,
      date: selectedSlot.date,
      startTime: selectedSlot.startTime,
      endTime: selectedSlot.endTime,
      status: 'confirmed',
    });
    bookTimeSlot(selectedSlot.id);
    setShowConfirm(false);
    setShowSuccess(true);
    setSelectedSlotId(null);
    setTimeout(() => setShowSuccess(false), 4000);
  }

  return (
    <div className="min-h-screen bg-navy-900 font-body text-navy-100 pb-12">
      <div className="max-w-5xl mx-auto px-4 pt-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 mb-10"
        >
          <Calendar className="w-8 h-8 text-gold-500" />
          <h1 className="text-3xl font-display font-bold text-white">预约指导</h1>
          <SoundWave barCount={7} />
        </motion.div>

        <section className="mb-10">
          <h2 className="text-xl font-semibold text-navy-200 mb-5 flex items-center gap-2">
            <User className="w-5 h-5 text-gold-500" />
            选择导师
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {teachers.map((teacher, idx) => (
              <motion.div
                key={teacher.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => handleSelectTeacher(teacher.id)}
                className={`relative cursor-pointer rounded-2xl border p-5 transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/10 ${
                  selectedTeacherId === teacher.id
                    ? 'border-gold-500 bg-navy-800/80 shadow-lg shadow-gold-500/10'
                    : 'border-navy-700 bg-navy-800/50 hover:border-navy-600'
                }`}
              >
                {selectedTeacherId === teacher.id && (
                  <div className="absolute top-3 right-3">
                    <CheckCircle2 className="w-5 h-5 text-gold-500" />
                  </div>
                )}
                <div className="flex gap-4">
                  <img
                    src={teacher.avatar}
                    alt={teacher.name}
                    className="w-16 h-16 rounded-xl object-cover ring-2 ring-navy-600"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg font-semibold text-white">{teacher.name}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-purple-soft/20 text-purple-soft">
                        {teacher.yearsExp}年经验
                      </span>
                    </div>
                    <StarRating rating={teacher.rating} />
                    <span className="text-xs text-navy-300 ml-2">({teacher.reviewCount}条评价)</span>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {teacher.specialties.map((s) => (
                        <span
                          key={s}
                          className="text-xs px-2 py-0.5 rounded-full bg-gold-500/10 text-gold-400 border border-gold-500/20"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-navy-300 mt-2 line-clamp-2">{teacher.bio}</p>
                    <div className="flex items-center gap-1 mt-2">
                      <DollarSign className="w-4 h-4 text-coral-soft" />
                      <span className="text-coral-soft font-semibold">¥{teacher.pricePerSession}</span>
                      <span className="text-xs text-navy-400">/节</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <AnimatePresence>
          {selectedTeacherId && (
            <motion.section
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-10 overflow-hidden"
            >
              <h2 className="text-xl font-semibold text-navy-200 mb-5 flex items-center gap-2">
                <Clock className="w-5 h-5 text-gold-500" />
                选择时间
              </h2>
              <div className="space-y-6">
                {slotsByDate.map(({ date, slots }) => (
                  <div key={date} className="bg-navy-800/50 rounded-2xl border border-navy-700 p-5">
                    <div className="flex items-center gap-3 mb-4">
                      <Calendar className="w-4 h-4 text-gold-500" />
                      <span className="text-sm font-medium text-white">{formatDateLabel(date)}</span>
                    </div>
                    {slots.length === 0 ? (
                      <p className="text-sm text-navy-400">暂无可用时段</p>
                    ) : (
                      <div className="flex flex-wrap gap-3">
                        {slots.map((slot) => {
                          const isAvailable = !slot.isBooked;
                          const isSelected = selectedSlotId === slot.id;
                          return (
                            <motion.button
                              key={slot.id}
                              whileHover={isAvailable ? { scale: 1.05 } : {}}
                              whileTap={isAvailable ? { scale: 0.95 } : {}}
                              disabled={!isAvailable}
                              onClick={() => isAvailable && handleSelectSlot(slot.id)}
                              className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all border ${
                                !isAvailable
                                  ? 'bg-red-500/10 border-red-500/20 text-red-400 cursor-not-allowed line-through'
                                  : isSelected
                                  ? 'bg-gold-500/20 border-gold-500 text-gold-400 shadow-md shadow-gold-500/10'
                                  : 'bg-green-500/10 border-green-500/20 text-green-400 hover:bg-green-500/20 cursor-pointer'
                              }`}
                            >
                              <Clock className="w-3.5 h-3.5" />
                              <span>{slot.startTime} - {slot.endTime}</span>
                              {!isAvailable && (
                                <span className="text-[10px] ml-1 px-1.5 py-0.5 rounded bg-red-500/20 text-red-300">
                                  已约
                                </span>
                              )}
                              {isAvailable && !isSelected && (
                                <span className="text-[10px] ml-1 px-1.5 py-0.5 rounded bg-green-500/20 text-green-300">
                                  可约
                                </span>
                              )}
                              {isSelected && (
                                <CheckCircle2 className="w-3.5 h-3.5 text-gold-400" />
                              )}
                            </motion.button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showConfirm && selectedTeacher && selectedSlot && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
              onClick={() => setShowConfirm(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-navy-800 border border-navy-600 rounded-2xl p-6 w-full max-w-md mx-4 shadow-2xl"
              >
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-lg font-semibold text-white">确认预约</h3>
                  <button
                    onClick={() => setShowConfirm(false)}
                    className="p-1 rounded-lg hover:bg-navy-700 transition-colors"
                  >
                    <X className="w-5 h-5 text-navy-300" />
                  </button>
                </div>
                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3">
                    <img
                      src={selectedTeacher.avatar}
                      alt={selectedTeacher.name}
                      className="w-12 h-12 rounded-xl object-cover"
                    />
                    <div>
                      <p className="font-medium text-white">{selectedTeacher.name}</p>
                      <p className="text-xs text-navy-300">{selectedTeacher.specialties.join(' · ')}</p>
                    </div>
                  </div>
                  <div className="bg-navy-900/60 rounded-xl p-4 space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-gold-500" />
                      <span className="text-navy-200">{formatDateLabel(selectedSlot.date)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-gold-500" />
                      <span className="text-navy-200">{selectedSlot.startTime} - {selectedSlot.endTime}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <DollarSign className="w-4 h-4 text-coral-soft" />
                      <span className="text-coral-soft font-semibold">¥{selectedTeacher.pricePerSession}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowConfirm(false)}
                    className="flex-1 py-2.5 rounded-xl border border-navy-600 text-navy-300 hover:bg-navy-700 transition-colors font-medium"
                  >
                    取消
                  </button>
                  <button
                    onClick={handleConfirm}
                    className="flex-1 py-2.5 rounded-xl bg-gold-500 text-navy-900 hover:bg-gold-400 transition-colors font-semibold"
                  >
                    确认预约
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
            >
              <div className="bg-navy-800 border border-green-500/30 rounded-2xl px-6 py-4 shadow-2xl shadow-green-500/10 flex items-start gap-3 max-w-sm">
                <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white mb-1">预约成功！</p>
                  <p className="text-sm text-navy-300">
                    请提前5分钟进入课堂，准备好练习材料。课程开始前30分钟可免费取消。
                  </p>
                </div>
                <button onClick={() => setShowSuccess(false)} className="flex-shrink-0 mt-0.5">
                  <X className="w-4 h-4 text-navy-400" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { voiceTypeOptions, levelOptions, preferenceOptions } from '@/data/students';
import { SoundWave } from '@/components/Shared';
import { User, Save, Volume2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Profile() {
  const { student, updateStudent } = useAppStore();
  const [voiceTypes, setVoiceTypes] = useState<string[]>(student.voiceTypes);
  const [level, setLevel] = useState<string>(student.level);
  const [preferences, setPreferences] = useState<string[]>(student.preferences);

  const toggleVoiceType = (type: string) => {
    setVoiceTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const togglePreference = (pref: string) => {
    setPreferences((prev) =>
      prev.includes(pref) ? prev.filter((p) => p !== pref) : [...prev, pref]
    );
  };

  const handleSave = () => {
    updateStudent({ voiceTypes, level, preferences });
  };

  const levelIndex = levelOptions.indexOf(level);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-navy-50">配音档案</h1>
          <p className="text-navy-400 text-sm mt-1">管理你的声音身份与练习偏好</p>
        </div>
        <SoundWave className="ml-4" barCount={8} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="card p-6"
      >
        <div className="flex items-center gap-5">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-gold-500/40 shadow-lg shadow-gold-500/10">
              <img
                src={student.avatar}
                alt={student.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-lg bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center shadow-md">
              <User className="w-3.5 h-3.5 text-navy-900" />
            </div>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-navy-50">{student.name}</h2>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-gold-500/15 text-gold-400 border border-gold-500/20">
                {student.level}
              </span>
              <span className="text-navy-400 text-xs">·</span>
              <span className="text-navy-400 text-xs">已练习 {student.totalSessions} 次</span>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="card p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <Volume2 className="w-5 h-5 text-gold-400" />
          <h3 className="text-lg font-semibold text-navy-50">声音类型</h3>
        </div>
        <p className="text-navy-400 text-sm mb-4">选择符合你声线特征的标签，可多选</p>
        <div className="flex flex-wrap gap-2.5">
          {voiceTypeOptions.map((type) => {
            const selected = voiceTypes.includes(type);
            return (
              <button
                key={type}
                onClick={() => toggleVoiceType(type)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                  selected
                    ? 'bg-gold-500/20 border-gold-500/40 text-gold-400'
                    : 'bg-navy-700/40 border-navy-500/30 text-navy-300 hover:border-navy-400/50'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="card p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <User className="w-5 h-5 text-gold-400" />
          <h3 className="text-lg font-semibold text-navy-50">配音等级</h3>
        </div>
        <p className="text-navy-400 text-sm mb-6">选择你当前的配音水平</p>
        <div className="flex items-center justify-between">
          {levelOptions.map((opt, i) => (
            <div key={opt} className="flex items-center">
              <button
                onClick={() => setLevel(opt)}
                className="flex flex-col items-center gap-2"
              >
                <div
                  className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                    i <= levelIndex
                      ? 'bg-gradient-to-br from-gold-500 to-gold-600 border-gold-500 shadow-lg shadow-gold-500/20'
                      : 'bg-navy-700/40 border-navy-500/30'
                  }`}
                >
                  <span
                    className={`text-xs font-bold ${
                      i <= levelIndex ? 'text-navy-900' : 'text-navy-400'
                    }`}
                  >
                    {i + 1}
                  </span>
                </div>
                <span
                  className={`text-xs font-medium ${
                    i === levelIndex
                      ? 'text-gold-400'
                      : i < levelIndex
                      ? 'text-gold-500/60'
                      : 'text-navy-400'
                  }`}
                >
                  {opt}
                </span>
              </button>
              {i < levelOptions.length - 1 && (
                <div
                  className={`w-8 sm:w-12 h-0.5 mx-1 mb-5 transition-all duration-300 ${
                    i < levelIndex
                      ? 'bg-gradient-to-r from-gold-500 to-gold-600'
                      : 'bg-navy-600/40'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="card p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <Volume2 className="w-5 h-5 text-gold-400" />
          <h3 className="text-lg font-semibold text-navy-50">练习偏好</h3>
        </div>
        <p className="text-navy-400 text-sm mb-4">选择你感兴趣的配音类型，可多选</p>
        <div className="flex flex-wrap gap-2.5">
          {preferenceOptions.map((pref) => {
            const selected = preferences.includes(pref);
            return (
              <button
                key={pref}
                onClick={() => togglePreference(pref)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                  selected
                    ? 'bg-gold-500/20 border-gold-500/40 text-gold-400'
                    : 'bg-navy-700/40 border-navy-500/30 text-navy-300 hover:border-navy-400/50'
                }`}
              >
                {pref}
              </button>
            );
          })}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        className="flex justify-end"
      >
        <button onClick={handleSave} className="btn-primary flex items-center gap-2">
          <Save className="w-4 h-4" />
          保存档案
        </button>
      </motion.div>
    </div>
  );
}

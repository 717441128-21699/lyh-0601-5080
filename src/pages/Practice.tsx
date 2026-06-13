import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mic,
  Play,
  Square,
  RotateCcw,
  BarChart3,
  MessageSquare,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { practicePieces, type PracticePiece, getRecommendedPieces } from '@/data/pieces';
import { SoundWave, ScoreRing, DifficultyBadge } from '@/components/Shared';

function randomScore() {
  return Math.floor(Math.random() * 31) + 65;
}

type PageState = 'select' | 'recording' | 'loading' | 'result';

export default function Practice() {
  const { student, isRecording, setIsRecording, analysisResult, setAnalysisResult, addRecord } =
    useAppStore();

  const [pageState, setPageState] = useState<PageState>('select');
  const [selectedPiece, setSelectedPiece] = useState<PracticePiece | null>(null);

  const recommended = getRecommendedPieces(
    student.voiceTypes,
    student.level,
    student.preferences
  );

  const handleStart = (piece: PracticePiece) => {
    setSelectedPiece(piece);
    setPageState('recording');
  };

  const handleRecord = () => {
    setIsRecording(true);
    setTimeout(() => {
      setIsRecording(false);
      setPageState('loading');
      setTimeout(() => {
        const pronunciationScore = randomScore();
        const intonationScore = randomScore();
        const emotionScore = randomScore();
        const overallScore = +(
          (pronunciationScore + intonationScore + emotionScore) /
          3
        ).toFixed(1);
        const suggestions = [
          '注意第三声的饱满度，避免吞音',
          '段落间停顿可以更自然，增强节奏感',
          '情感表达整体不错，可尝试更丰富的层次',
        ];
        const result = {
          id: `r${Date.now()}`,
          studentId: student.id,
          pieceId: selectedPiece!.id,
          pieceTitle: selectedPiece!.title,
          pieceType: selectedPiece!.type,
          pronunciationScore,
          intonationScore,
          emotionScore,
          overallScore,
          suggestions,
          date: new Date().toISOString().split('T')[0],
        };
        setAnalysisResult(result);
        addRecord(result);
        setPageState('result');
      }, 1500);
    }, 2000);
  };

  const handleReset = () => {
    setSelectedPiece(null);
    setAnalysisResult(null);
    setPageState('select');
  };

  return (
    <div className="min-h-screen pb-8">
      <AnimatePresence mode="wait">
        {pageState === 'select' && (
          <motion.div
            key="select"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <h1 className="text-2xl font-bold text-navy-50 font-display">今日练习</h1>
              <SoundWave barCount={7} />
            </div>

            <p className="text-navy-300 text-sm mb-6">
              根据你的水平和偏好，为你推荐以下练习片段
            </p>

            <div className="grid gap-4">
              {recommended.map((piece, i) => (
                <motion.div
                  key={piece.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="card-hover p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-semibold text-navy-50">{piece.title}</h3>
                        <span className="tag-gold">{piece.type}</span>
                        <DifficultyBadge difficulty={piece.difficulty} />
                      </div>

                      <p className="text-navy-300 text-sm mb-3 line-clamp-2">
                        {piece.content}
                      </p>

                      <div className="flex items-center gap-4 text-xs text-navy-400">
                        <span className="flex items-center gap-1">
                          <Play className="w-3 h-3" />
                          {Math.floor(piece.duration / 60)}:{String(piece.duration % 60).padStart(2, '0')}
                        </span>
                        <div className="flex gap-1.5">
                          {piece.tags.map((tag) => (
                            <span key={tag} className="tag-purple">{tag}</span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleStart(piece)}
                      className="btn-primary flex items-center gap-2 text-sm whitespace-nowrap shrink-0"
                    >
                      <Mic className="w-4 h-4" />
                      开始练习
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {pageState === 'recording' && selectedPiece && (
          <motion.div
            key="recording"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center"
          >
            <div className="w-full mb-8">
              <div className="card p-6">
                <div className="flex items-center gap-2 mb-4">
                  <h2 className="text-xl font-bold text-navy-50 font-display">
                    {selectedPiece.title}
                  </h2>
                  <span className="tag-gold">{selectedPiece.type}</span>
                </div>
                <p className="text-navy-200 leading-relaxed text-base">
                  {selectedPiece.content}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-6 py-8">
              <motion.button
                onClick={handleRecord}
                className={`w-24 h-24 rounded-full flex items-center justify-center transition-colors ${
                  isRecording
                    ? 'bg-coral-soft shadow-lg shadow-coral-soft/30'
                    : 'bg-gradient-to-br from-gold-500 to-gold-600 shadow-lg shadow-gold-500/30 hover:from-gold-400 hover:to-gold-500'
                }`}
                animate={
                  isRecording
                    ? { scale: [1, 1.1, 1], transition: { repeat: Infinity, duration: 1 } }
                    : { scale: 1 }
                }
              >
                {isRecording ? (
                  <Square className="w-8 h-8 text-white" fill="white" />
                ) : (
                  <Mic className="w-8 h-8 text-navy-900" />
                )}
              </motion.button>

              <p className="text-navy-300 text-sm">
                {isRecording ? '录音中，请朗读上方内容...' : '点击开始录音'}
              </p>

              {isRecording && (
                <SoundWave barCount={12} className="h-12" />
              )}
            </div>

            <button
              onClick={handleReset}
              className="btn-secondary flex items-center gap-2 text-sm mt-4"
            >
              <RotateCcw className="w-4 h-4" />
              返回选择
            </button>
          </motion.div>
        )}

        {pageState === 'loading' && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-24"
          >
            <div className="relative w-20 h-20 mb-6">
              <motion.div
                className="absolute inset-0 rounded-full border-4 border-gold-500/30"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              />
              <motion.div
                className="absolute inset-2 rounded-full border-4 border-t-gold-500 border-r-transparent border-b-transparent border-l-transparent"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <BarChart3 className="w-8 h-8 text-gold-400" />
              </div>
            </div>
            <p className="text-navy-200 font-medium">AI 分析中...</p>
            <p className="text-navy-400 text-sm mt-2">正在评估你的发音、语调和情感表达</p>
          </motion.div>
        )}

        {pageState === 'result' && analysisResult && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <div className="text-center mb-8">
              <motion.div
                className="relative inline-flex items-center justify-center mb-4"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
              >
                <svg width={140} height={140}>
                  <circle
                    cx={70}
                    cy={70}
                    r={62}
                    fill="none"
                    stroke="rgba(59,83,125,0.2)"
                    strokeWidth="6"
                  />
                  <motion.circle
                    cx={70}
                    cy={70}
                    r={62}
                    fill="none"
                    stroke="url(#resultGold)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 62}
                    initial={{ strokeDashoffset: 2 * Math.PI * 62 }}
                    animate={{
                      strokeDashoffset:
                        2 * Math.PI * 62 - (analysisResult.overallScore / 100) * 2 * Math.PI * 62,
                    }}
                    transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                    transform="rotate(-90 70 70)"
                  />
                  <defs>
                    <linearGradient id="resultGold" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#F0B429" />
                      <stop offset="100%" stopColor="#F5C94F" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <motion.span
                    className="text-4xl font-bold text-gold-400 font-display"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                  >
                    {analysisResult.overallScore}
                  </motion.span>
                  <span className="text-xs text-navy-300">综合评分</span>
                </div>
              </motion.div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { label: '发音准确度', score: analysisResult.pronunciationScore },
                { label: '语调匹配度', score: analysisResult.intonationScore },
                { label: '情感表达', score: analysisResult.emotionScore },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  className="card p-4 flex flex-col items-center gap-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.15 }}
                >
                  <ScoreRing score={item.score} size={90} label={item.label} />
                </motion.div>
              ))}
            </div>

            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              <h3 className="text-lg font-semibold text-navy-50 mb-4 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-gold-500" />
                提升建议
              </h3>
              <div className="grid gap-3">
                {analysisResult.suggestions.map((suggestion, i) => (
                  <motion.div
                    key={i}
                    className="card p-4 flex items-start gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.0 + i * 0.1 }}
                  >
                    <CheckCircle2 className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                    <span className="text-navy-200 text-sm">{suggestion}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="flex gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
            >
              <button onClick={handleReset} className="btn-primary flex-1 flex items-center justify-center gap-2">
                <RotateCcw className="w-4 h-4" />
                继续练习
              </button>
              <NavLink
                to="/history"
                className="btn-secondary flex-1 flex items-center justify-center gap-2"
              >
                <BarChart3 className="w-4 h-4" />
                查看历史
                <ChevronRight className="w-4 h-4" />
              </NavLink>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

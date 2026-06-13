import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { SoundWave } from '@/components/Shared';
import {
  Home,
  User,
  Mic,
  Calendar,
  ClipboardList,
  History,
  Crown,
  GraduationCap,
  Sun,
  Moon,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

const studentNav = [
  { to: '/', icon: Home, label: '首页' },
  { to: '/profile', icon: User, label: '配音档案' },
  { to: '/practice', icon: Mic, label: '练习' },
  { to: '/booking', icon: Calendar, label: '预约指导' },
  { to: '/history', icon: History, label: '历史记录' },
  { to: '/membership', icon: Crown, label: '会员中心' },
];

const teacherNav = [
  { to: '/', icon: Home, label: '首页' },
  { to: '/teacher', icon: ClipboardList, label: '工作台' },
  { to: '/history', icon: History, label: '历史记录' },
];

export default function Layout() {
  const { currentRole, setRole, student } = useAppStore();
  const navItems = currentRole === 'student' ? studentNav : teacherNav;
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-navy-900">
      <aside
        className={`${
          collapsed ? 'w-20' : 'w-64'
        } flex flex-col border-r border-navy-700/50 bg-navy-950/80 backdrop-blur-xl transition-all duration-300`}
      >
        <div className="flex items-center gap-3 px-5 py-6 border-b border-navy-700/30">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center flex-shrink-0">
            <Mic className="w-5 h-5 text-navy-900" />
          </div>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col"
            >
              <h1 className="font-display text-xl font-bold text-gold-400">声韵</h1>
              <p className="text-[10px] text-navy-400">VoiceCraft Studio</p>
            </motion.div>
          )}
          {!collapsed && <SoundWave className="ml-auto" barCount={3} />}
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={() => {
                const isActive =
                  item.to === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.to);
                return `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                  isActive
                    ? 'bg-gold-500/10 text-gold-400 border border-gold-500/20'
                    : 'text-navy-300 hover:bg-navy-800/50 hover:text-navy-100'
                }`;
              }}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && (
                <span className="text-sm font-medium">{item.label}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-navy-700/30 space-y-3">
          <div
            className={`flex items-center gap-3 p-2 rounded-xl bg-navy-800/50 cursor-pointer`}
            onClick={() => setCollapsed(!collapsed)}
          >
            <div className="w-8 h-8 rounded-lg bg-navy-700 flex items-center justify-center">
              {collapsed ? <Sun className="w-4 h-4 text-gold-400" /> : <Moon className="w-4 h-4 text-navy-300" />}
            </div>
            {!collapsed && <span className="text-xs text-navy-400">收起侧栏</span>}
          </div>

          <div
            className={`flex items-center gap-3 p-2 rounded-xl bg-navy-800/50 cursor-pointer hover:bg-navy-700/50 transition-colors`}
            onClick={() => setRole(currentRole === 'student' ? 'teacher' : 'student')}
          >
            <div className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0">
              {currentRole === 'student' ? (
                <img src={student.avatar} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-purple-soft/20 flex items-center justify-center">
                  <GraduationCap className="w-4 h-4 text-purple-soft" />
                </div>
              )}
            </div>
            {!collapsed && (
              <div className="flex flex-col">
                <span className="text-xs text-navy-100">{currentRole === 'student' ? student.name : '赵声远'}</span>
                <span className="text-[10px] text-navy-400">
                  {currentRole === 'student' ? '切换到老师端 →' : '切换到学员端 →'}
                </span>
              </div>
            )}
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="p-6 lg:p-8 max-w-7xl mx-auto"
        >
          <Outlet />
        </motion.div>
      </main>
    </div>
  );
}

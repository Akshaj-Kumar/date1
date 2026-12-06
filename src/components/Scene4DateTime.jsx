import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, ChevronLeft, ChevronRight, X } from 'lucide-react';
import CuteCat from './CuteCat';
import { soundEngine } from '../utils/soundEngine';

const HOURS = [
  '9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM', '3 PM',
  '4 PM', '5 PM', '6 PM', '7 PM', '8 PM', '9 PM', '10 PM', '11 PM',
];
const MINUTES = ['00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55'];
const WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function formatFullDate(date) {
  if (!date) return '';
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'long',
    day: 'numeric',
  });
}

function WheelColumn({ items, selected, onSelect }) {
  const listRef = useRef(null);
  const itemHeight = 44;

  useEffect(() => {
    const idx = items.indexOf(selected);
    if (listRef.current && idx >= 0) {
      listRef.current.scrollTo({ top: idx * itemHeight, behavior: 'smooth' });
    }
  }, [selected, items]);

  const handleScroll = () => {
    if (!listRef.current) return;
    const idx = Math.round(listRef.current.scrollTop / itemHeight);
    const clamped = Math.max(0, Math.min(items.length - 1, idx));
    if (items[clamped] !== selected) {
      onSelect(items[clamped]);
    }
  };

  return (
    <div className="relative h-[132px] w-24 overflow-hidden">
      <div
        ref={listRef}
        onScroll={handleScroll}
        className="no-scrollbar h-full overflow-y-auto snap-y snap-mandatory py-[44px]"
      >
        {items.map((item) => {
          const active = item === selected;
          return (
            <button
              key={item}
              type="button"
              onClick={() => {
                soundEngine.playSoftClick();
                onSelect(item);
              }}
              className={`flex h-[44px] w-full snap-center items-center justify-center text-[15px] transition-all ${
                active
                  ? 'font-bold text-[#c92858] scale-105'
                  : 'font-medium text-[#9f828d] hover:text-[#6e4b57]'
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Scene4DateTime({
  toName = 'Mia',
  selectedDate,
  setSelectedDate,
  selectedTime,
  setSelectedTime,
  onNext,
}) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(
    selectedDate ? selectedDate.getFullYear() : today.getFullYear()
  );
  const [viewMonth, setViewMonth] = useState(
    selectedDate ? selectedDate.getMonth() : today.getMonth()
  );
  const [openModal, setOpenModal] = useState(null); // 'date' | 'time' | null

  // Temporary wheel values for Time modal
  const [tempHour, setTempHour] = useState('8 PM');
  const [tempMinute, setTempMinute] = useState('00');

  const openTimePicker = () => {
    soundEngine.playSoftClick();
    if (selectedTime) {
      const [hm, ampm] = selectedTime.split(' ');
      const [h, m] = hm.split(':');
      setTempHour(`${h} ${ampm}`);
      setTempMinute(m);
    } else {
      setTempHour('8 PM');
      setTempMinute('00');
    }
    setOpenModal('time');
  };

  const confirmTime = () => {
    soundEngine.playSoftClick();
    const [h, ampm] = tempHour.split(' ');
    setSelectedTime(`${h}:${tempMinute} ${ampm}`);
    setOpenModal(null);
  };

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayOffset = new Date(viewYear, viewMonth, 1).getDay();

  const goPrevMonth = () => {
    soundEngine.playSoftClick();
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    soundEngine.playSoftClick();
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const isSameDay = (d1, d2) =>
    d1 &&
    d2 &&
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate();

  const ready = Boolean(selectedDate && selectedTime);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4 }}
      className="relative flex h-full w-full flex-col items-center justify-center px-6 py-6 select-none"
    >
      <CuteCat pose="heart" className="-mb-3 scale-95 z-10" />

      <div className="mt-1 text-center">
        <h2 className="font-serif text-[21px] font-bold text-[#2c1821]">
          {toName}, when works for you?
        </h2>
        <p className="mt-0.5 font-serif text-[13px] italic text-[#7e5463]">
          Pick a day and a time, I&apos;ll fit around it.
        </p>
      </div>

      {/* Inputs Card */}
      <div className="mt-4 w-full max-w-[330px] rounded-2xl border border-white/80 bg-[#fff8fa]/95 p-4 shadow-[0_14px_30px_-10px_rgba(140,42,74,0.2)] space-y-3.5">
        {/* Date Input */}
        <div>
          <label className="block text-[9.5px] font-bold tracking-[0.16em] text-[#9b7482] uppercase mb-1.5">
            DATE
          </label>
          <button
            type="button"
            onClick={() => {
              soundEngine.playSoftClick();
              setOpenModal('date');
            }}
            className="flex w-full items-center justify-between rounded-xl border border-[#eedde3] bg-white px-3.5 py-2.5 text-left text-[14px] transition hover:border-[#e69eb3] focus:outline-none"
          >
            <span className={selectedDate ? 'font-semibold text-[#2c1821]' : 'text-[#b59aa4]'}>
              {selectedDate ? formatFullDate(selectedDate) : 'Pick a day'}
            </span>
            <Calendar className="h-4 w-4 text-[#d85a82]" />
          </button>
        </div>

        {/* Time Input */}
        <div>
          <label className="block text-[9.5px] font-bold tracking-[0.16em] text-[#9b7482] uppercase mb-1.5">
            TIME
          </label>
          <button
            type="button"
            onClick={openTimePicker}
            className="flex w-full items-center justify-between rounded-xl border border-[#eedde3] bg-white px-3.5 py-2.5 text-left text-[14px] transition hover:border-[#e69eb3] focus:outline-none"
          >
            <span className={selectedTime ? 'font-semibold text-[#2c1821]' : 'text-[#b59aa4]'}>
              {selectedTime || 'Pick a time'}
            </span>
            <Clock className="h-4 w-4 text-[#d85a82]" />
          </button>
        </div>
      </div>

      {/* Next CTA */}
      <motion.button
        type="button"
        disabled={!ready}
        onClick={() => {
          if (!ready) return;
          soundEngine.playSoftClick();
          onNext();
        }}
        whileHover={ready ? { scale: 1.02 } : {}}
        whileTap={ready ? { scale: 0.97 } : {}}
        className={`mt-5 w-full max-w-[330px] rounded-full py-3.5 text-[15px] font-bold transition-all ${
          ready
            ? 'btn-shimmer relative overflow-hidden bg-gradient-to-b from-[#ea4f7d] to-[#d42d5e] text-white shadow-[0_12px_24px_-6px_rgba(212,45,94,0.5)] cursor-pointer'
            : 'bg-[#e6c4cf]/70 text-white/80 cursor-not-allowed'
        }`}
      >
        Next
      </motion.button>

      {/* Date & Time Picker Modals */}
      <AnimatePresence>
        {openModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenModal(null)}
            className="absolute inset-0 z-40 flex items-center justify-center rounded-[inherit] bg-[#451d2a]/25 p-5 backdrop-blur-[2px]"
          >
            {openModal === 'date' && (
              <motion.div
                initial={{ scale: 0.92, opacity: 0, y: 10 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.94, opacity: 0, y: 8 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-[320px] rounded-3xl bg-white p-5 shadow-[0_24px_48px_rgba(80,20,40,0.28)]"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-serif text-[18px] font-bold text-[#2c1821]">
                    Pick a day
                  </h3>
                  <button
                    type="button"
                    onClick={() => setOpenModal(null)}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-[#fdebf0] text-[#d9386a] hover:bg-[#fad6e0]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Month Nav */}
                <div className="flex items-center justify-between mb-3 px-1">
                  <button
                    type="button"
                    onClick={goPrevMonth}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-[#8d6473] hover:bg-[#fdf2f5]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="text-[14px] font-bold text-[#2c1821]">
                    {MONTHS[viewMonth]} {viewYear}
                  </span>
                  <button
                    type="button"
                    onClick={goNextMonth}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-[#8d6473] hover:bg-[#fdf2f5]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Weekday header */}
                <div className="grid grid-cols-7 text-center text-[10px] font-semibold tracking-wider text-[#b0929d] mb-1.5">
                  {WEEKDAYS.map((w) => (
                    <div key={w}>{w}</div>
                  ))}
                </div>

                {/* Days grid */}
                <div className="grid grid-cols-7 gap-y-1 text-center">
                  {Array.from({ length: firstDayOffset }).map((_, i) => (
                    <div key={`empty-${i}`} />
                  ))}
                  {Array.from({ length: daysInMonth }).map((_, idx) => {
                    const dayNum = idx + 1;
                    const cellDate = new Date(viewYear, viewMonth, dayNum);
                    const isSelected = isSameDay(cellDate, selectedDate);
                    return (
                      <button
                        key={dayNum}
                        type="button"
                        onClick={() => {
                          soundEngine.playSoftClick();
                          setSelectedDate(cellDate);
                          setOpenModal(null);
                        }}
                        className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-[13px] font-medium transition ${
                          isSelected
                            ? 'bg-[#d9386a] font-bold text-white shadow-sm'
                            : 'text-[#3a222b] hover:bg-[#fdebf0]'
                        }`}
                      >
                        {dayNum}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {openModal === 'time' && (
              <motion.div
                initial={{ scale: 0.92, opacity: 0, y: 10 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.94, opacity: 0, y: 8 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-[310px] rounded-3xl bg-white p-5 shadow-[0_24px_48px_rgba(80,20,40,0.28)]"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-serif text-[18px] font-bold text-[#2c1821]">
                    Pick a time
                  </h3>
                  <button
                    type="button"
                    onClick={() => setOpenModal(null)}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-[#fdebf0] text-[#d9386a] hover:bg-[#fad6e0]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Drum wheel picker */}
                <div className="relative my-2 flex items-center justify-center gap-2">
                  {/* Center selection highlight band */}
                  <div className="pointer-events-none absolute inset-x-2 top-1/2 h-[44px] -translate-y-1/2 rounded-xl bg-[#fdebf0]" />

                  <WheelColumn
                    items={HOURS}
                    selected={tempHour}
                    onSelect={setTempHour}
                  />

                  <span className="relative z-10 text-lg font-bold text-[#c92858]">:</span>

                  <WheelColumn
                    items={MINUTES}
                    selected={tempMinute}
                    onSelect={setTempMinute}
                  />
                </div>

                <motion.button
                  type="button"
                  onClick={confirmTime}
                  whileTap={{ scale: 0.97 }}
                  className="mt-3 w-full rounded-full bg-gradient-to-b from-[#ea4f7d] to-[#d42d5e] py-3 text-[14px] font-bold text-white shadow-[0_8px_18px_-4px_rgba(212,45,94,0.45)]"
                >
                  Done
                </motion.button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

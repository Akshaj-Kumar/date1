import React, { useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, QrCode } from 'lucide-react';
import FloatingBackdrop from './components/FloatingBackdrop';
import Scene1Envelope from './components/Scene1Envelope';
import Scene2ScratchAndAsk from './components/Scene2ScratchAndAsk';
import Scene3YesCelebration from './components/Scene3YesCelebration';
import Scene4DateTime from './components/Scene4DateTime';
import Scene5Activities from './components/Scene5Activities';
import Scene6Ticket from './components/Scene6Ticket';
import CustomizeQrModal from './components/CustomizeQrModal';
import { soundEngine } from './utils/soundEngine';

export default function App() {
  const initialNames = useMemo(() => {
    if (typeof window === 'undefined') return { to: 'Mia', from: 'Alex' };
    const params = new URLSearchParams(window.location.search);
    return {
      to: params.get('to')?.trim() || 'Mia',
      from: params.get('from')?.trim() || 'Alex',
    };
  }, []);

  const [toName, setToName] = useState(initialNames.to);
  const [fromName, setFromName] = useState(initialNames.from);
  const [scene, setScene] = useState(1);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedActivities, setSelectedActivities] = useState([]);
  const [muted, setMuted] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.setMuted(next);
  };

  const toggleActivity = (id) => {
    setSelectedActivities((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleReplay = () => {
    soundEngine.playSoftClick();
    setSelectedDate(null);
    setSelectedTime('');
    setSelectedActivities([]);
    setScene(1);
  };

  return (
    <div className="romantic-outer-bg relative flex min-h-screen w-full items-center justify-center overflow-hidden p-0 sm:p-5">
      {/* Discreet corner controls (kept minimal so card matches video cleanly) */}
      <div className="fixed top-3 right-3 z-30 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setShowCustomize(true)}
          title="Personalize names & QR"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-white/40 text-[#6e3a4c] backdrop-blur-md transition hover:bg-white/75"
        >
          <QrCode className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={toggleMute}
          title={muted ? 'Unmute sounds' : 'Mute sounds'}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-white/40 text-[#6e3a4c] backdrop-blur-md transition hover:bg-white/75"
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </div>

      {/* Main Tall Portrait Invitation Card */}
      <main className="romantic-card-bg relative flex h-screen w-full max-w-[420px] flex-col overflow-hidden sm:h-[760px] sm:max-h-[92vh] sm:rounded-[34px]">
        <FloatingBackdrop />

        <div className="relative z-10 h-full w-full">
          <AnimatePresence mode="wait">
            {scene === 1 && (
              <Scene1Envelope
                key="scene-1"
                toName={toName}
                onOpen={() => setScene(2)}
              />
            )}

            {scene === 2 && (
              <Scene2ScratchAndAsk
                key="scene-2"
                toName={toName}
                onYes={() => setScene(3)}
              />
            )}

            {scene === 3 && (
              <Scene3YesCelebration
                key="scene-3"
                toName={toName}
                onContinue={() => setScene(4)}
              />
            )}

            {scene === 4 && (
              <Scene4DateTime
                key="scene-4"
                toName={toName}
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
                selectedTime={selectedTime}
                setSelectedTime={setSelectedTime}
                onNext={() => setScene(5)}
              />
            )}

            {scene === 5 && (
              <Scene5Activities
                key="scene-5"
                toName={toName}
                selectedActivities={selectedActivities}
                onToggleActivity={toggleActivity}
                onNext={() => setScene(6)}
              />
            )}

            {scene === 6 && (
              <Scene6Ticket
                key="scene-6"
                toName={toName}
                fromName={fromName}
                selectedDate={selectedDate}
                selectedTime={selectedTime}
                selectedActivities={selectedActivities}
                onReplay={handleReplay}
              />
            )}
          </AnimatePresence>
        </div>
      </main>

      <AnimatePresence>
        {showCustomize && (
          <CustomizeQrModal
            toName={toName}
            fromName={fromName}
            onUpdateNames={(newTo, newFrom) => {
              setToName(newTo);
              setFromName(newFrom);
            }}
            onClose={() => setShowCustomize(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

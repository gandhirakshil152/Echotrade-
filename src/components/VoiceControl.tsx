import React from 'react';
import { Mic, MicOff, Volume2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface VoiceControlProps {
  isListening: boolean;
  transcript: string;
  supported: boolean;
  onStart: () => void;
  onStop: () => void;
  suggestion?: string;
}

export const VoiceControl: React.FC<VoiceControlProps> = ({
  isListening,
  transcript,
  supported,
  onStart,
  onStop,
  suggestion,
}) => {
  if (!supported) {
    return (
      <div className="glass-card p-4 text-center text-muted-foreground">
        Voice commands not supported in this browser
      </div>
    );
  }

  return (
    <div className="glass-card p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Volume2 className="w-5 h-5 text-primary" />
          <h3 className="font-mono font-semibold">Voice Commands</h3>
        </div>
        <Button
          variant="voice"
          size="icon"
          onClick={isListening ? onStop : onStart}
          className={cn(
            "w-14 h-14 transition-all duration-300",
            isListening && "voice-pulse bg-primary text-primary-foreground"
          )}
        >
          {isListening ? (
            <MicOff className="w-6 h-6" />
          ) : (
            <Mic className="w-6 h-6" />
          )}
        </Button>
      </div>

      {transcript && (
        <div className="p-3 bg-secondary/50 rounded-lg">
          <p className="text-sm text-muted-foreground mb-1">Heard:</p>
          <p className="font-medium">{transcript}</p>
        </div>
      )}

      {suggestion && (
        <div className="p-3 rounded-lg border border-primary/40 bg-primary/10 flex items-start gap-2">
          <Sparkles className="w-4 h-4 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground mb-0.5">Interpreted as</p>
            <p className="font-mono text-sm font-semibold text-primary uppercase">{suggestion}</p>
          </div>
        </div>
      )}

      <div className="text-xs text-muted-foreground space-y-1">
        <p className="font-medium text-foreground mb-2">Try saying:</p>
        <p>"Buy 10 shares of AAPL"</p>
        <p>"Buy 10 RELIANCE at 2500 rupees" (limit order)</p>
        <p>"Sell 5 TCS at 4000" (limit order)</p>
        <p>"Search MSFT" or "Price of GOOGL"</p>
        <p>"Show portfolio" or "Show watchlist"</p>
      </div>
    </div>
  );
};

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Response } from "@/components/ai-elements/response";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  ArrowLeft,
  Heart,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Square,
  Wand2,
} from "lucide-react";
import FloatingBackground from "./FloatingBackground";
import { useGenerateMeditation } from "@/features/meditation/hooks/useGenerateMeditation";
import {
  MeditationGenerationError,
  type MeditationScript,
} from "@/features/meditation/api/generate-meditation";
import { toMarkdown } from "@/features/meditation/lib/format-script";
import MeditationScriptPreview from "@/features/meditation/components/MeditationScriptPreview";
import type { MoodEntry } from "@/features/meditation/types";

interface MeditationPlayerProps {
  recentMood: MoodEntry | null;
  onComplete: () => void;
  onBack: () => void;
}

const phases = [
  {
    name: "Awareness",
    duration: 180,
    color: "bg-gradient-awareness",
    accent: "awareness-bright",
  },
  {
    name: "Acceptance",
    duration: 120,
    color: "bg-gradient-acceptance",
    accent: "acceptance-bright",
  },
  {
    name: "Processing",
    duration: 240,
    color: "bg-gradient-processing",
    accent: "processing-bright",
  },
  {
    name: "Reframing",
    duration: 180,
    color: "bg-gradient-reframing",
    accent: "reframing-bright",
  },
  {
    name: "Integration",
    duration: 120,
    color: "bg-gradient-integration",
    accent: "integration-bright",
  },
  {
    name: "Maintenance",
    duration: 120,
    color: "bg-gradient-maintenance",
    accent: "maintenance-bright",
  },
] as const;

type Phase = (typeof phases)[number];

const defaultScriptCopy = (phase: Phase["name"]) =>
  `Welcome to the ${phase} phase. Take a deep breath and allow yourself to be present in this moment. Tomo will guide you through this beautiful journey.`;

const MeditationPlayer = ({ recentMood, onComplete, onBack }: MeditationPlayerProps) => {
  const [currentPhase, setCurrentPhase] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [script, setScript] = useState<MeditationScript | null>(null);
  const [fallbackScript, setFallbackScript] = useState<string | null>(null);
  const [showScriptSheet, setShowScriptSheet] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const { toast } = useToast();

  const {
    mutateAsync: requestScript,
    isPending: isScriptPending,
    error: scriptError,
    reset: resetScriptState,
  } = useGenerateMeditation();

  const currentPhaseData = phases[currentPhase];
  const totalDuration = currentPhaseData.duration;
  const progress = (timeElapsed / totalDuration) * 100;

  const moodContext = recentMood?.mood_text ?? "neutral";

  const scriptPreview = useMemo(
    () => toMarkdown(script?.script ?? fallbackScript ?? ""),
    [script, fallbackScript],
  );

  const initializeSession = useCallback(async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from("meditation_sessions")
        .insert({
          user_id: user.id,
          mood_input: moodContext,
          selected_phase: phases[0].name,
          session_duration: 0,
          completed: false,
        })
        .select()
        .single();

      if (error) throw error;
      setSessionId(data.id);
    } catch (error) {
      console.error("Error initializing session", error);
    }
  }, [moodContext]);

  const fetchMeditationScript = useCallback(async () => {
    setScript(null);
    setFallbackScript(null);
    resetScriptState();

    try {
      const generated = await requestScript({
        phase: currentPhaseData.name,
        moodContext,
        duration: currentPhaseData.duration,
      });

      setScript(generated);
    } catch (error) {
      if (error instanceof MeditationGenerationError) {
        setFallbackScript(error.fallbackScript ?? defaultScriptCopy(currentPhaseData.name));
        toast({
          title: "Using a gentle fallback script",
          description: error.message,
          variant: "secondary",
        });
      } else {
        console.error("Unexpected script error", error);
        setFallbackScript(defaultScriptCopy(currentPhaseData.name));
        toast({
          title: "We couldn't personalise this phase",
          description: "Reusing a safe script while we recover.",
          variant: "destructive",
        });
      }
    }
  }, [currentPhaseData, moodContext, requestScript, resetScriptState, toast]);

  const stopTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const completeSession = useCallback(async () => {
    setIsPlaying(false);
    stopTimer();

    if (sessionId) {
      try {
        await supabase
          .from("meditation_sessions")
          .update({
            completed: true,
            selected_phase: currentPhaseData.name,
            session_duration: phases.reduce((sum, phase) => sum + phase.duration, 0),
            ai_model: script?.model ?? null,
          })
          .eq("id", sessionId);
      } catch (error) {
        console.error("Error updating session", error);
      }
    }

    toast({
      title: "Meditation complete ✨",
      description: "You closed every phase with care. Tomo saved your progress.",
    });

    setTimeout(() => {
      onComplete();
    }, 1600);
  }, [currentPhaseData.name, onComplete, script?.model, sessionId, stopTimer, toast]);

  const startTimer = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setTimeElapsed((prev) => {
        const newTime = prev + 1;

        if (newTime >= totalDuration) {
          if (currentPhase < phases.length - 1) {
            setCurrentPhase((phaseIndex) => phaseIndex + 1);
            setTimeElapsed(0);
            return 0;
          }

          completeSession();
          return newTime;
        }

        return newTime;
      });
    }, 1000);
  }, [completeSession, currentPhase, totalDuration]);

  const togglePlayPause = useCallback(() => {
    if (isPlaying) {
      stopTimer();
      setIsPlaying(false);
    } else {
      startTimer();
      setIsPlaying(true);
    }
  }, [isPlaying, startTimer, stopTimer]);

  const resetMeditation = useCallback(() => {
    stopTimer();
    setIsPlaying(false);
    setTimeElapsed(0);
    setCurrentPhase(0);
  }, [stopTimer]);

  const formatTime = useCallback((seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  }, []);

  useEffect(() => {
    initializeSession();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [initializeSession]);

  useEffect(() => {
    fetchMeditationScript();
  }, [fetchMeditationScript]);

  useEffect(() => {
    if (scriptError) {
      console.warn("Script error", scriptError);
    }
  }, [scriptError]);

  const quickStats = useMemo(
    () => [
      { label: "Tone", value: script?.tone ?? "gentle" },
      { label: "Pacing", value: script?.pacing ?? "steady" },
      { label: "Model", value: script?.model ?? "fallback" },
    ],
    [script],
  );

  return (
    <div
      className={`relative min-h-screen overflow-hidden transition-all duration-700 ${currentPhaseData.color}`}
    >
      <FloatingBackground />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-10 sm:px-6 lg:px-10">
        <div className="flex w-full max-w-4xl flex-col gap-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <Button
              variant="ghost"
              onClick={onBack}
              className="text-white/80 hover:text-white"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Exit
            </Button>

            <div className="flex flex-wrap justify-center gap-2 text-xs font-medium text-white/70 sm:justify-end">
              <Badge className="bg-white/15 text-white">
                Phase {currentPhase + 1} of {phases.length}
              </Badge>
              <Badge className="bg-white/15 text-white">
                Mood: {moodContext}
              </Badge>
            </div>
          </div>

          <Card className="bg-white/10 backdrop-blur-md">
            <CardContent className="space-y-8 p-6 sm:p-8">
              <div className="flex flex-col items-center gap-4 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/15">
                  <Heart className="h-10 w-10 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-semibold text-white sm:text-4xl">
                    {currentPhaseData.name}
                  </h1>
                  <p className="mt-2 text-white/80">
                    {formatTime(totalDuration - timeElapsed)} remaining
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Progress value={progress} className="h-2 bg-white/20" />
                <div className="flex items-center justify-between text-xs uppercase tracking-wide text-white/70">
                  <span>{formatTime(timeElapsed)}</span>
                  <span>{formatTime(totalDuration)}</span>
                </div>
              </div>

              <div className="flex flex-col gap-3 rounded-2xl border border-white/15 bg-white/10 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm text-white/70">
                    <Wand2 className="h-4 w-4" />
                    Script preview
                  </span>

                  <Sheet open={showScriptSheet} onOpenChange={setShowScriptSheet}>
                    <SheetTrigger asChild>
                      <Button size="sm" variant="secondary" className="bg-white/20 text-white hover:bg-white/30">
                        Full Script
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto bg-background p-0 sm:rounded-t-3xl">
                      <SheetHeader className="space-y-1 border-b border-border px-6 py-4 text-left">
                        <SheetTitle className="text-lg font-semibold">
                          {currentPhaseData.name} guidance
                        </SheetTitle>
                        <SheetDescription className="text-sm text-muted-foreground">
                          Preview the full narration, cues, and affirmations Tomo generated for this phase.
                        </SheetDescription>
                      </SheetHeader>
                      <div className="px-4 py-6 sm:px-6">
                        {script ? (
                          <MeditationScriptPreview script={script} />
                        ) : (
                          <div className="space-y-4 text-sm text-muted-foreground">
                            <p>{fallbackScript ?? defaultScriptCopy(currentPhaseData.name)}</p>
                          </div>
                        )}
                      </div>
                    </SheetContent>
                  </Sheet>
                </div>

                <div className="flex flex-col gap-6 text-left text-base leading-relaxed text-white/90 sm:text-lg">
                  {isScriptPending ? (
                    <div className="space-y-3">
                      <Skeleton className="h-4 w-4/5 bg-white/20" />
                      <Skeleton className="h-4 w-3/5 bg-white/20" />
                      <Skeleton className="h-4 w-2/3 bg-white/20" />
                    </div>
                  ) : (
                    <Response className="prose prose-invert max-w-none text-base leading-relaxed sm:text-lg">
                      {scriptPreview || defaultScriptCopy(currentPhaseData.name)}
                    </Response>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 text-xs uppercase tracking-wide text-white/70">
                  {quickStats.map((stat) => (
                    <Badge key={stat.label} className="bg-white/10 text-white">
                      {stat.label}: {stat.value}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-center gap-4 sm:gap-6">
                <Button
                  variant="ghost"
                  size="lg"
                  onClick={resetMeditation}
                  className="text-white/80 hover:text-white"
                >
                  <RotateCcw className="h-6 w-6" />
                </Button>

                <Button
                  size="lg"
                  onClick={togglePlayPause}
                  className="h-16 w-16 rounded-full border-2 border-white/30 bg-white/20 text-white hover:bg-white/30 sm:h-20 sm:w-20"
                >
                  {isPlaying ? (
                    <Pause className="h-8 w-8" />
                  ) : (
                    <Play className="ml-1 h-8 w-8" />
                  )}
                </Button>

                <Button
                  variant="ghost"
                  size="lg"
                  onClick={completeSession}
                  className="text-white/80 hover:text-white"
                >
                  <Square className="h-6 w-6" />
                </Button>
              </div>

              <div className="flex justify-center">
                <div className="flex items-center gap-2">
                  {phases.map((_, index) => (
                    <span
                      key={index}
                      className={`h-2 w-2 rounded-full transition-all ${
                        index === currentPhase
                          ? "scale-125 bg-white"
                          : index < currentPhase
                          ? "bg-white/70"
                          : "bg-white/30"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium text-white/80">
              <Sparkles className="h-4 w-4" />
              Tomo is holding space for you
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MeditationPlayer;

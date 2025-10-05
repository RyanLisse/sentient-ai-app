import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Response } from "@/components/ai-elements/response";
import { type MeditationScript } from "../api/generate-meditation";
import { toChipLabel, toMarkdown } from "../lib/format-script";
import { Sparkles, Wind, BrainCircuit } from "lucide-react";

interface MeditationScriptPreviewProps {
  script: MeditationScript;
}

export const MeditationScriptPreview = ({ script }: MeditationScriptPreviewProps) => (
  <Card className="bg-card/90 backdrop-blur supports-[backdrop-filter]:bg-card/70">
    <CardHeader className="space-y-2">
      <CardTitle className="flex flex-col gap-2 text-xl md:text-2xl">
        <span className="inline-flex items-center gap-2 text-sm font-medium text-awareness-bright">
          <Sparkles className="h-4 w-4" />
          Guided script generated with {script.model}
        </span>
        <span>{script.summary}</span>
      </CardTitle>

      <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
        <Badge variant="secondary" className="bg-awareness/20 text-awareness-bright">
          Tone: {toChipLabel(script.tone)}
        </Badge>
        <Badge variant="secondary" className="bg-acceptance/20 text-acceptance-bright">
          Pacing: {toChipLabel(script.pacing)}
        </Badge>
        <Badge variant="secondary" className="bg-card/60">
          Tokens: {script.usage?.totalTokens ?? "n/a"}
        </Badge>
      </div>
    </CardHeader>

    <CardContent className="space-y-6">
      <section className="space-y-3">
        <h3 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
          Breathwork Cues
        </h3>
        <div className="flex flex-wrap gap-2">
          {script.breathingCues.map((cue) => (
            <Badge
              key={cue}
              className="bg-awareness/15 text-awareness-bright border-awareness/30"
            >
              <Wind className="mr-1 h-3 w-3" />
              {cue}
            </Badge>
          ))}
        </div>
      </section>

      <Separator className="bg-white/10" />

      <section className="space-y-3">
        <h3 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
          Affirmations
        </h3>
        <div className="flex flex-col gap-2">
          {script.affirmations.map((line) => (
            <span
              key={line}
              className="inline-flex items-center gap-2 rounded-lg border border-integration/30 bg-integration/10 px-3 py-2 text-sm text-integration-bright"
            >
              <BrainCircuit className="h-3.5 w-3.5" />
              {line}
            </span>
          ))}
        </div>
      </section>

      <Separator className="bg-white/10" />

      <section className="space-y-3">
        <h3 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
          Full Script
        </h3>
        <ScrollArea className="max-h-[360px] rounded-xl border border-white/5 bg-background/60 p-4">
          <Response>{toMarkdown(script.script)}</Response>
        </ScrollArea>
      </section>
    </CardContent>
  </Card>
);

export default MeditationScriptPreview;

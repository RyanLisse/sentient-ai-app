import { useMutation } from "@tanstack/react-query";
import {
  generateMeditation,
  type MeditationGenerationInput,
  MeditationGenerationError,
  type MeditationScript,
} from "../api/generate-meditation";

interface UseGenerateMeditationResult {
  mutateAsync: (input: MeditationGenerationInput) => Promise<MeditationScript>;
  isPending: boolean;
  error: MeditationGenerationError | null;
  reset: () => void;
}

export const useGenerateMeditation = (): UseGenerateMeditationResult => {
  const mutation = useMutation<MeditationScript, MeditationGenerationError, MeditationGenerationInput>({
    mutationFn: generateMeditation,
  });

  return {
    mutateAsync: mutation.mutateAsync,
    isPending: mutation.status === "pending",
    error: mutation.error ?? null,
    reset: mutation.reset,
  };
};

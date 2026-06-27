import { useCallback } from 'react';
import { useAppState } from '../context/AppContext';

const COST_MATRIX = {
  director: 15,
  video: 10,
  image: 2,
  character: 8,
  audio: 5,
};

const PROGRESS_STEPS = [10, 25, 40, 60, 75, 90, 100];

function uid() {
  return `job_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function delay(ms) {
  return new Promise(res => setTimeout(res, ms));
}

export function useGenerationEngine() {
  const { state, dispatch } = useAppState();

  const generateMedia = useCallback(async (config) => {
    const { type, prompt, ...meta } = config;
    const cost = COST_MATRIX[type];

    if (cost === undefined) {
      return { ok: false, error: `Unknown media type: ${type}` };
    }

    if (state.availableCredits < cost) {
      return {
        ok: false,
        error: 'insufficient_credits',
        required: cost,
        available: state.availableCredits,
      };
    }

    const job = {
      id: uid(),
      type,
      prompt,
      status: 'queued',
      progress: 0,
      createdAt: Date.now(),
      ...meta,
    };

    dispatch({ type: 'DEDUCT_CREDITS', payload: cost });
    dispatch({ type: 'QUEUE_JOB', payload: job });

    // Simulate async processing pipeline
    (async () => {
      await delay(400);
      dispatch({ type: 'UPDATE_JOB', payload: { id: job.id, status: 'processing', progress: 0 } });

      for (const progress of PROGRESS_STEPS) {
        await delay(300 + Math.random() * 400);
        if (progress < 100) {
          dispatch({ type: 'UPDATE_JOB', payload: { id: job.id, progress } });
        }
      }

      const libraryItem = {
        id: job.id,
        type,
        prompt,
        status: 'completed',
        completedAt: Date.now(),
        thumbnail: null,
        ...meta,
      };

      dispatch({ type: 'UPDATE_JOB', payload: { id: job.id, status: 'completed', progress: 100 } });
      dispatch({ type: 'ADD_TO_LIBRARY', payload: libraryItem });
    })();

    return { ok: true, jobId: job.id };
  }, [state.availableCredits, dispatch]);

  return { generateMedia, costMatrix: COST_MATRIX };
}

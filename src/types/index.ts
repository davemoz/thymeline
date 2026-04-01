/**
 * Represents a single task or step in a cooking recipe.
 */
export interface IStep {
  /** Unique identifier for the step */
  id: string;
  /** Description or name of the task */
  title: string;
  /** Total time the step takes from start to finish in minutes */
  duration_minutes: number;
  /** Time the user actually needs to spend actively working on this step in minutes */
  active_time_minutes: number;
  /** Array of step IDs that must be completed before this step can begin */
  depends_on: string[];
  /** Whether this step can be done alongside other tasks */
  is_parallelizable: boolean;
}

/**
 * Represents a complete recipe with a target completion time and ordered steps.
 */
export interface IRecipe {
  /** Unique identifier for the recipe */
  id: string;
  /** Name of the recipe */
  title: string;
  /** Desired time the meal should be ready (e.g., "19:00" for 7:00 PM) */
  target_completion_time: string;
  /** List of all steps required to complete the recipe */
  steps: IStep[];
}

/**
 * Represents a step with its calculated start and end times.
 */
export interface IScheduledStep extends IStep {
  /** The time this step should begin */
  startTime: Date;
  /** The time this step will finish */
  endTime: Date;
}

import { IRecipe, IStep, IScheduledStep } from "../types";

/**
 * Generates a reverse-chronological timeline of steps based on a target completion time.
 * Calculates when each step needs to start so all dependencies are met and
 * everything finishes by the desired targetTime.
 *
 * @param {IRecipe} recipe - The recipe containing all steps and dependencies.
 * @param {Date} targetTime - The absolute Date/Time the dish should be fully ready.
 * @returns {IScheduledStep[]} An array of steps sorted by their required start times (earliest first).
 */
export const generateTimeline = (
  recipe: IRecipe,
  targetTime: Date,
): IScheduledStep[] => {
  // 1. Create a map for quick dependency lookups
  const stepsMap = new Map<string, IStep>();
  recipe.steps.forEach((step) => stepsMap.set(step.id, step));

  // 2. Track the scheduled times for each step
  const scheduledSteps = new Map<string, IScheduledStep>();

  /**
   * Recursive function to calculate the time for a given step.
   * Traverses backwards from the step's end time.
   */
  const scheduleStep = (stepId: string, requiredEndTime: Date): void => {
    const step = stepsMap.get(stepId);
    if (!step) {
      console.warn(`Step with ID ${stepId} not found.`);
      return;
    }

    // Check if step is already scheduled.
    // If it is, and the new requiredEndTime is EARLIER than its currently scheduled endTime,
    // we must adjust it to ensure all downstream dependencies are satisfied.
    const existingSchedule = scheduledSteps.get(stepId);
    if (existingSchedule && existingSchedule.endTime <= requiredEndTime) {
      return; // Already scheduled early enough to satisfy this path
    }

    // Calculate start time: requiredEndTime - duration
    const startTime = new Date(
      requiredEndTime.getTime() - step.duration_minutes * 60000,
    );

    const scheduledStep: IScheduledStep = {
      ...step,
      startTime,
      endTime: requiredEndTime,
    };

    scheduledSteps.set(stepId, scheduledStep);

    // Recursively schedule all steps this step depends on,
    // ensuring those prerequisite steps finish before THIS step begins.
    step.depends_on.forEach((prereqId) => {
      scheduleStep(prereqId, startTime);
    });
  };

  // 3. Identify "terminal" steps (steps that do not exist in any other step's depends_on list).
  // These steps dictates the final completion, so they must finish exactly AT the targetTime
  const allPrereqIds = new Set<string>();
  recipe.steps.forEach((step) => {
    step.depends_on.forEach((id) => allPrereqIds.add(id));
  });

  const terminalSteps = recipe.steps.filter(
    (step) => !allPrereqIds.has(step.id),
  );

  // 4. Begin traversal from the terminal steps backward
  terminalSteps.forEach((step) => {
    scheduleStep(step.id, targetTime);
  });

  // 5. Convert map to array and sort chronologically by startTime
  const timeline = Array.from(scheduledSteps.values()).sort(
    (a, b) => a.startTime.getTime() - b.startTime.getTime(),
  );

  return timeline;
};

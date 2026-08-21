export interface AttendanceResult {
  currentPercentage: number;
  formattedPercentage: string;
  status: 'safe' | 'warning' | 'danger';
  message: string;
  classesNeeded: number;
  leewayClasses: number;
}

export interface Course {
  id: string;
  name: string;
  credits: number;
  gradePoint: number;
}

export interface GpaResult {
  gpa: number;
  totalCredits: number;
  totalPoints: number;
}

/**
 * Calculates current attendance percentage and required/leeway classes.
 * NOTE (Workshop Starter Issue): Displays NaN% if totalClasses is set to 0 due to missing 0-check.
 */
export function calculateAttendance(
  presentClasses: number,
  totalClasses: number,
  targetPercentage: number = 75
): AttendanceResult {
  // DELIBERATE STARTER BUG FOR WORKSHOP PR:
  // Missing check for totalClasses === 0.
  // When totalClasses is 0, (0 / 0) * 100 evaluates to NaN.
    // Handle zero total classes to prevent NaN%
  if (totalClasses === 0) {
    return {
      currentPercentage: 0,
      formattedPercentage: '0.0%',
      status: 'warning',
      message: 'Please enter a valid number of total classes.',
      classesNeeded: 0,
      leewayClasses: 0,
    };
  }

  const currentPercentage = (presentClasses / totalClasses) * 100;
  const formattedPercentage = `${currentPercentage.toFixed(1)}%`;
  const targetRatio = targetPercentage / 100;

  if (currentPercentage >= targetPercentage) {
    // How many classes can be skipped while staying at or above target?
    // present / (total + x) >= targetRatio => present >= targetRatio * total + targetRatio * x
    // x <= (present - targetRatio * total) / targetRatio
    const maxSkippable = Math.floor((presentClasses - targetRatio * totalClasses) / targetRatio);
    const leeway = Math.max(0, maxSkippable);

    return {
      currentPercentage,
      formattedPercentage,
      status: 'safe',
      message: leeway > 0 
        ? `You can safely miss the next ${leeway} class${leeway > 1 ? 'es' : ''} and still maintain ${targetPercentage}%.`
        : `You are exactly on target at ${targetPercentage}%. Do not miss any upcoming classes!`,
      classesNeeded: 0,
      leewayClasses: leeway,
    };
  } else {
    // How many consecutive classes must be attended to reach target?
    // (present + x) / (total + x) >= targetRatio
    // present + x >= targetRatio * total + targetRatio * x
    // x * (1 - targetRatio) >= targetRatio * total - present
    // x >= (targetRatio * total - present) / (1 - targetRatio)
    const needed = Math.ceil((targetRatio * totalClasses - presentClasses) / (1 - targetRatio));
    const classesNeeded = Math.max(0, needed);

    return {
      currentPercentage,
      formattedPercentage,
      status: currentPercentage < targetPercentage - 15 ? 'danger' : 'warning',
      message: `You need to attend the next ${classesNeeded} consecutive class${classesNeeded > 1 ? 'es' : ''} to reach ${targetPercentage}%.`,
      classesNeeded,
      leewayClasses: 0,
    };
  }
}

/**
 * Calculates weighted Grade Point Average.
 * NOTE (Workshop Starter Issue): Fails to validate negative credit inputs.
 */
export function calculateGpa(courses: Course[]): GpaResult {
  if (!courses || courses.length === 0) {
    return { gpa: 0, totalCredits: 0, totalPoints: 0 };
  }

  // DELIBERATE STARTER BUG FOR WORKSHOP PR:
  // Does not filter or validate negative credits!
  // If user inputs negative credit (e.g. -3), it gets added directly to totalCredits.
  let totalCredits = 0;
  let totalPoints = 0;

  for (const course of courses) {
    totalCredits += course.credits;
    totalPoints += course.credits * course.gradePoint;
  }

  const gpa = totalCredits > 0 ? parseFloat((totalPoints / totalCredits).toFixed(2)) : 0;

  return {
    gpa,
    totalCredits,
    totalPoints,
  };
}

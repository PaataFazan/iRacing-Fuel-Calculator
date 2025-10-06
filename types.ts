export interface Track {
  name: string;
  category: string;
  length?: string;
  country?: string;
}

export interface CalculationResult {
  totalFuel: number;
  safeFuel: number;
  finishLaps: number;
  pitStops: number;
  lapsRemaining: number;
  optimalPitLaps: number[];
  fuelForLastStop: number;
  noStopTarget: number;
  adjustedFuelPerLap: number;
}

export interface CalculationInputs {
  fuelPerLap: string;
  safetyLaps: string;
  tankCapacity: string;
  raceDurationMode: 'time' | 'laps';
  timePerLap?: string;
  totalTimeRemaining?: string;
  raceLaps?: string;
  fuelUnit: 'liters' | 'gallons';
  trackTemp: string;
  airTemp: string;
  humidity: string;
  tempUnit: 'celsius' | 'fahrenheit';
}

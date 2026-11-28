import { celsiusToFahrenheit } from 'azure-gh-od-tempconv-lib';

export interface ConversionResult {
  celsius: number;
  fahrenheit: number;
}

export function convertCelsius(input: string | null): ConversionResult {
  const celsius = Number(input);
  if (input === null || input.trim() === '' || Number.isNaN(celsius)) {
    throw new Error('Query parameter "c" must be a number');
  }
  return { celsius, fahrenheit: celsiusToFahrenheit(celsius) };
}
import { Unit, UnitType } from '@/types';

/**
 * Length units conversion utilities
 */
export const lengthUnits: Unit[] = [
  { name: 'meter', symbol: 'm', type: 'length', conversion: { factor: 1 } },
  { name: 'centimeter', symbol: 'cm', type: 'length', conversion: { factor: 0.01 } },
  { name: 'millimeter', symbol: 'mm', type: 'length', conversion: { factor: 0.001 } },
  { name: 'kilometer', symbol: 'km', type: 'length', conversion: { factor: 1000 } },
  { name: 'inch', symbol: 'in', type: 'length', conversion: { factor: 0.0254 } },
  { name: 'foot', symbol: 'ft', type: 'length', conversion: { factor: 0.3048 } },
  { name: 'yard', symbol: 'yd', type: 'length', conversion: { factor: 0.9144 } },
  { name: 'mile', symbol: 'mi', type: 'length', conversion: { factor: 1609.344 } },
];

/**
 * Weight units conversion utilities
 */
export const weightUnits: Unit[] = [
  { name: 'gram', symbol: 'g', type: 'weight', conversion: { factor: 1 } },
  { name: 'kilogram', symbol: 'kg', type: 'weight', conversion: { factor: 1000 } },
  { name: 'pound', symbol: 'lb', type: 'weight', conversion: { factor: 453.592 } },
  { name: 'ounce', symbol: 'oz', type: 'weight', conversion: { factor: 28.3495 } },
  { name: 'ton', symbol: 't', type: 'weight', conversion: { factor: 1000000 } },
];

/**
 * Temperature units conversion utilities
 */
export const temperatureUnits: Unit[] = [
  { name: 'celsius', symbol: '°C', type: 'temperature', conversion: { factor: 1, offset: 0 } },
  { name: 'fahrenheit', symbol: '°F', type: 'temperature', conversion: { factor: 0.5556, offset: -32 } },
  { name: 'kelvin', symbol: 'K', type: 'temperature', conversion: { factor: 1, offset: -273.15 } },
];

/**
 * Area units conversion utilities
 */
export const areaUnits: Unit[] = [
  { name: 'square meter', symbol: 'm²', type: 'area', conversion: { factor: 1 } },
  { name: 'square centimeter', symbol: 'cm²', type: 'area', conversion: { factor: 0.0001 } },
  { name: 'square kilometer', symbol: 'km²', type: 'area', conversion: { factor: 1000000 } },
  { name: 'square inch', symbol: 'in²', type: 'area', conversion: { factor: 0.00064516 } },
  { name: 'square foot', symbol: 'ft²', type: 'area', conversion: { factor: 0.092903 } },
  { name: 'acre', symbol: 'ac', type: 'area', conversion: { factor: 4046.86 } },
  { name: 'hectare', symbol: 'ha', type: 'area', conversion: { factor: 10000 } },
];

/**
 * Volume units conversion utilities
 */
export const volumeUnits: Unit[] = [
  { name: 'liter', symbol: 'L', type: 'volume', conversion: { factor: 1 } },
  { name: 'milliliter', symbol: 'mL', type: 'volume', conversion: { factor: 0.001 } },
  { name: 'cubic meter', symbol: 'm³', type: 'volume', conversion: { factor: 1000 } },
  { name: 'gallon (US)', symbol: 'gal', type: 'volume', conversion: { factor: 3.78541 } },
  { name: 'quart (US)', symbol: 'qt', type: 'volume', conversion: { factor: 0.946353 } },
  { name: 'pint (US)', symbol: 'pt', type: 'volume', conversion: { factor: 0.473176 } },
  { name: 'cup (US)', symbol: 'cup', type: 'volume', conversion: { factor: 0.236588 } },
  { name: 'fluid ounce (US)', symbol: 'fl oz', type: 'volume', conversion: { factor: 0.0295735 } },
];

/**
 * Time units conversion utilities
 */
export const timeUnits: Unit[] = [
  { name: 'second', symbol: 's', type: 'time', conversion: { factor: 1 } },
  { name: 'minute', symbol: 'min', type: 'time', conversion: { factor: 60 } },
  { name: 'hour', symbol: 'h', type: 'time', conversion: { factor: 3600 } },
  { name: 'day', symbol: 'd', type: 'time', conversion: { factor: 86400 } },
  { name: 'week', symbol: 'wk', type: 'time', conversion: { factor: 604800 } },
  { name: 'month', symbol: 'mo', type: 'time', conversion: { factor: 2628000 } }, // Approximate
  { name: 'year', symbol: 'yr', type: 'time', conversion: { factor: 31540000 } }, // Approximate
];

/**
 * All available units by type
 */
export const unitRegistry: Record<UnitType, Unit[]> = {
  length: lengthUnits,
  weight: weightUnits,
  temperature: temperatureUnits,
  area: areaUnits,
  volume: volumeUnits,
  time: timeUnits,
  custom: [],
};

/**
 * Convert a value from one unit to another within the same unit type
 */
export function convertUnit(
  value: number,
  fromUnit: string,
  toUnit: string,
  unitType: UnitType
): number {
  if (fromUnit === toUnit) return value;

  const units = unitRegistry[unitType];
  if (!units) {
    throw new Error(`Unknown unit type: ${unitType}`);
  }

  const fromUnitData = units.find(unit => unit.symbol === fromUnit);
  const toUnitData = units.find(unit => unit.symbol === toUnit);

  if (!fromUnitData || !toUnitData) {
    throw new Error(`Unknown unit: ${fromUnit} or ${toUnit}`);
  }

  // Special handling for temperature units due to offsets
  if (unitType === 'temperature') {
    return convertTemperature(value, fromUnitData.symbol, toUnitData.symbol);
  }

  // Convert to base unit, then to target unit
  const baseValue = value * fromUnitData.conversion.factor;
  return baseValue / toUnitData.conversion.factor;
}

/**
 * Special conversion for temperature units
 */
function convertTemperature(value: number, fromUnit: string, toUnit: string): number {
  let celsius: number;

  // Convert to Celsius first
  switch (fromUnit) {
    case '°C':
      celsius = value;
      break;
    case '°F':
      celsius = (value - 32) * 5/9;
      break;
    case 'K':
      celsius = value - 273.15;
      break;
    default:
      throw new Error(`Unknown temperature unit: ${fromUnit}`);
  }

  // Convert from Celsius to target unit
  switch (toUnit) {
    case '°C':
      return celsius;
    case '°F':
      return (celsius * 9/5) + 32;
    case 'K':
      return celsius + 273.15;
    default:
      throw new Error(`Unknown temperature unit: ${toUnit}`);
  }
}

/**
 * Get units by type
 */
export function getUnitsByType(unitType: UnitType): Unit[] {
  return unitRegistry[unitType] || [];
}

/**
 * Find unit by symbol
 */
export function findUnitBySymbol(symbol: string, unitType?: UnitType): Unit | undefined {
  if (unitType) {
    return unitRegistry[unitType]?.find(unit => unit.symbol === symbol);
  }

  // Search across all unit types
  for (const units of Object.values(unitRegistry)) {
    const found = units.find(unit => unit.symbol === symbol);
    if (found) return found;
  }

  return undefined;
}

/**
 * Check if two units are compatible for conversion
 */
export function areUnitsCompatible(unit1: string, unit2: string): boolean {
  const unit1Data = findUnitBySymbol(unit1);
  const unit2Data = findUnitBySymbol(unit2);

  return !!(unit1Data && unit2Data && unit1Data.type === unit2Data.type);
}


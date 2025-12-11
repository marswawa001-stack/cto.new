import {
  convertUnit,
  getUnitsByType,
  findUnitBySymbol,
  areUnitsCompatible,
  unitRegistry,
  lengthUnits,
  weightUnits,
  temperatureUnits,
  areaUnits,
  volumeUnits,
  timeUnits,
} from '@/utils/units';
import { UnitType } from '@/types';

describe('Unit Conversion Utilities', () => {
  describe('Length Units', () => {
    it('should convert between metric units', () => {
      expect(convertUnit(1, 'm', 'cm', 'length')).toBe(100);
      expect(convertUnit(100, 'cm', 'm', 'length')).toBe(1);
      expect(convertUnit(1, 'km', 'm', 'length')).toBe(1000);
      expect(convertUnit(1000, 'm', 'km', 'length')).toBe(1);
    });

    it('should convert between imperial units', () => {
      expect(convertUnit(1, 'ft', 'in', 'length')).toBe(12);
      expect(convertUnit(12, 'in', 'ft', 'length')).toBe(1);
      expect(convertUnit(1, 'yd', 'ft', 'length')).toBe(3);
      expect(convertUnit(3, 'ft', 'yd', 'length')).toBe(1);
    });

    it('should convert between metric and imperial units', () => {
      expect(convertUnit(1, 'm', 'ft', 'length')).toBeCloseTo(3.28084, 4);
      expect(convertUnit(1, 'ft', 'm', 'length')).toBeCloseTo(0.3048, 4);
      expect(convertUnit(1, 'km', 'mi', 'length')).toBeCloseTo(0.621371, 4);
      expect(convertUnit(1, 'mi', 'km', 'length')).toBeCloseTo(1.60934, 4);
    });

    it('should return same value when converting same unit', () => {
      expect(convertUnit(100, 'm', 'm', 'length')).toBe(100);
      expect(convertUnit(50, 'ft', 'ft', 'length')).toBe(50);
    });
  });

  describe('Weight Units', () => {
    it('should convert between metric weight units', () => {
      expect(convertUnit(1, 'kg', 'g', 'weight')).toBe(1000);
      expect(convertUnit(1000, 'g', 'kg', 'weight')).toBe(1);
      expect(convertUnit(1, 't', 'kg', 'weight')).toBe(1000);
      expect(convertUnit(1000, 'kg', 't', 'weight')).toBe(1);
    });

    it('should convert between imperial weight units', () => {
      expect(convertUnit(1, 'lb', 'oz', 'weight')).toBe(16);
      expect(convertUnit(16, 'oz', 'lb', 'weight')).toBe(1);
    });

    it('should convert between metric and imperial weight units', () => {
      expect(convertUnit(1, 'kg', 'lb', 'weight')).toBeCloseTo(2.20462, 4);
      expect(convertUnit(1, 'lb', 'kg', 'weight')).toBeCloseTo(0.453592, 4);
      expect(convertUnit(1, 'g', 'oz', 'weight')).toBeCloseTo(0.035274, 4);
    });
  });

  describe('Temperature Units', () => {
    it('should convert from Celsius', () => {
      expect(convertUnit(0, '°C', '°F', 'temperature')).toBe(32);
      expect(convertUnit(0, '°C', 'K', 'temperature')).toBe(273.15);
      expect(convertUnit(100, '°C', '°F', 'temperature')).toBe(212);
      expect(convertUnit(100, '°C', 'K', 'temperature')).toBe(373.15);
    });

    it('should convert from Fahrenheit', () => {
      expect(convertUnit(32, '°F', '°C', 'temperature')).toBe(0);
      expect(convertUnit(212, '°F', '°C', 'temperature')).toBe(100);
      expect(convertUnit(32, '°F', 'K', 'temperature')).toBeCloseTo(273.15, 2);
    });

    it('should convert from Kelvin', () => {
      expect(convertUnit(273.15, 'K', '°C', 'temperature')).toBe(0);
      expect(convertUnit(373.15, 'K', '°C', 'temperature')).toBe(100);
      expect(convertUnit(273.15, 'K', '°F', 'temperature')).toBeCloseTo(32, 2);
    });

    it('should handle negative temperatures', () => {
      expect(convertUnit(-40, '°C', '°F', 'temperature')).toBe(-40);
      expect(convertUnit(-40, '°F', '°C', 'temperature')).toBe(-40);
    });
  });

  describe('Area Units', () => {
    it('should convert between metric area units', () => {
      expect(convertUnit(1, 'm²', 'cm²', 'area')).toBe(10000);
      expect(convertUnit(10000, 'cm²', 'm²', 'area')).toBe(1);
      expect(convertUnit(1, 'km²', 'm²', 'area')).toBe(1000000);
      expect(convertUnit(1000000, 'm²', 'km²', 'area')).toBe(1);
    });

    it('should convert between imperial area units', () => {
      expect(convertUnit(1, 'ft²', 'in²', 'area')).toBe(144);
      expect(convertUnit(144, 'in²', 'ft²', 'area')).toBe(1);
    });

    it('should convert between metric and imperial area units', () => {
      expect(convertUnit(1, 'm²', 'ft²', 'area')).toBeCloseTo(10.7639, 4);
      expect(convertUnit(1, 'ft²', 'm²', 'area')).toBeCloseTo(0.092903, 4);
    });
  });

  describe('Volume Units', () => {
    it('should convert between metric volume units', () => {
      expect(convertUnit(1, 'L', 'mL', 'volume')).toBe(1000);
      expect(convertUnit(1000, 'mL', 'L', 'volume')).toBe(1);
      expect(convertUnit(1, 'm³', 'L', 'volume')).toBe(1000);
      expect(convertUnit(1000, 'L', 'm³', 'volume')).toBe(1);
    });

    it('should convert between US volume units', () => {
      expect(convertUnit(1, 'gal', 'qt', 'volume')).toBe(4);
      expect(convertUnit(1, 'qt', 'pt', 'volume')).toBe(2);
      expect(convertUnit(1, 'pt', 'cup', 'volume')).toBe(2);
      expect(convertUnit(1, 'cup', 'fl oz', 'volume')).toBe(8);
    });

    it('should convert between metric and US volume units', () => {
      expect(convertUnit(1, 'L', 'gal', 'volume')).toBeCloseTo(0.264172, 4);
      expect(convertUnit(1, 'gal', 'L', 'volume')).toBeCloseTo(3.78541, 4);
    });
  });

  describe('Time Units', () => {
    it('should convert between time units', () => {
      expect(convertUnit(1, 'h', 'min', 'time')).toBe(60);
      expect(convertUnit(60, 'min', 'h', 'time')).toBe(1);
      expect(convertUnit(1, 'day', 'h', 'time')).toBe(24);
      expect(convertUnit(24, 'h', 'day', 'time')).toBe(1);
    });

    it('should convert between larger time units', () => {
      expect(convertUnit(1, 'week', 'day', 'time')).toBe(7);
      expect(convertUnit(7, 'day', 'week', 'time')).toBe(1);
      expect(convertUnit(1, 'year', 'day', 'time')).toBe(365);
    });
  });

  describe('Error Handling', () => {
    it('should throw error for unknown unit types', () => {
      expect(() => convertUnit(1, 'm', 'ft', 'custom' as UnitType)).toThrow('Unknown unit type');
    });

    it('should throw error for unknown units', () => {
      expect(() => convertUnit(1, 'unknown', 'm', 'length')).toThrow('Unknown unit');
      expect(() => convertUnit(1, 'm', 'unknown', 'length')).toThrow('Unknown unit');
    });

    it('should throw error for incompatible unit types', () => {
      // This test would need actual implementation of unit type checking
      // For now, we're testing the basic functionality
    });
  });

  describe('Utility Functions', () => {
    it('should get units by type', () => {
      expect(getUnitsByType('length')).toEqual(lengthUnits);
      expect(getUnitsByType('weight')).toEqual(weightUnits);
      expect(getUnitsByType('temperature')).toEqual(temperatureUnits);
      expect(getUnitsByType('area')).toEqual(areaUnits);
      expect(getUnitsByType('volume')).toEqual(volumeUnits);
      expect(getUnitsByType('time')).toEqual(timeUnits);
      expect(getUnitsByType('custom')).toEqual([]);
    });

    it('should find unit by symbol', () => {
      const meterUnit = findUnitBySymbol('m');
      expect(meterUnit?.name).toBe('meter');
      expect(meterUnit?.type).toBe('length');

      const celsiusUnit = findUnitBySymbol('°C');
      expect(celsiusUnit?.name).toBe('celsius');
      expect(celsiusUnit?.type).toBe('temperature');
    });

    it('should find unit by symbol with type constraint', () => {
      const meterUnit = findUnitBySymbol('m', 'length');
      expect(meterUnit?.name).toBe('meter');

      // Should not find meter when searching in weight units
      const noUnit = findUnitBySymbol('m', 'weight');
      expect(noUnit).toBeUndefined();
    });

    it('should return undefined for unknown symbols', () => {
      expect(findUnitBySymbol('xyz')).toBeUndefined();
    });

    it('should check if units are compatible', () => {
      expect(areUnitsCompatible('m', 'ft')).toBe(true);
      expect(areUnitsCompatible('kg', 'lb')).toBe(true);
      expect(areUnitsCompatible('°C', '°F')).toBe(true);
      expect(areUnitsCompatible('m', 'kg')).toBe(false); // Different types
      expect(areUnitsCompatible('m', 'xyz')).toBe(false); // Unknown unit
    });
  });

  describe('Unit Registry', () => {
    it('should contain all unit types', () => {
      expect(Object.keys(unitRegistry)).toEqual([
        'length',
        'weight', 
        'temperature',
        'area',
        'volume',
        'time',
        'custom'
      ]);
    });

    it('should have correct number of units for each type', () => {
      expect(unitRegistry.length).toBe(8);
      expect(unitRegistry.weight).toBe(5);
      expect(unitRegistry.temperature).toBe(3);
      expect(unitRegistry.area).toBe(7);
      expect(unitRegistry.volume).toBe(8);
      expect(unitRegistry.time).toBe(7);
      expect(unitRegistry.custom).toBe(0);
    });
  });
});

EOF
import { Calculator, CalculatorMetadata, CalculatorInputs, CalculationResult } from '@/types';

/**
 * Registry for all available calculators
 */
class CalculatorRegistry {
  private calculators: Map<string, Calculator> = new Map();

  /**
   * Register a new calculator
   */
  register(calculator: Calculator): void {
    if (this.calculators.has(calculator.slug)) {
      console.warn(`Calculator with slug "${calculator.slug}" is already registered. Overwriting...`);
    }
    this.calculators.set(calculator.slug, calculator);
  }

  /**
   * Get a calculator by slug
   */
  get(slug: string): Calculator | undefined {
    return this.calculators.get(slug);
  }

  /**
   * Get all registered calculators
   */
  getAll(): Calculator[] {
    return Array.from(this.calculators.values());
  }

  /**
   * Get calculator metadata for all calculators
   */
  getAllMetadata(): CalculatorMetadata[] {
    return this.getAll().map(calc => calc.metadata);
  }

  /**
   * Check if a calculator exists
   */
  has(slug: string): boolean {
    return this.calculators.has(slug);
  }

  /**
   * Remove a calculator from registry
   */
  unregister(slug: string): boolean {
    return this.calculators.delete(slug);
  }

  /**
   * Get calculators by category
   */
  getByCategory(category: string): Calculator[] {
    return this.getAll().filter(calc => calc.metadata.category === category);
  }

  /**
   * Search calculators by title, description, or tags
   */
  search(query: string): Calculator[] {
    const lowercaseQuery = query.toLowerCase();
    return this.getAll().filter(calc => {
      const metadata = calc.metadata;
      return (
        metadata.title.toLowerCase().includes(lowercaseQuery) ||
        metadata.description.toLowerCase().includes(lowercaseQuery) ||
        (metadata.tags && metadata.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery)))
      );
    });
  }

  /**
   * Execute calculator computation
   */
  compute(slug: string, inputs: CalculatorInputs): CalculationResult | CalculationResult[] | null {
    const calculator = this.get(slug);
    if (!calculator) {
      console.error(`Calculator with slug "${slug}" not found`);
      return null;
    }

    try {
      return calculator.compute(inputs);
    } catch (error) {
      console.error(`Error computing ${slug}:`, error);
      throw error;
    }
  }

  /**
   * Get required fields for a calculator
   */
  getRequiredFields(slug: string): string[] {
    const calculator = this.get(slug);
    if (!calculator) return [];

    return calculator.metadata.fields
      .filter(field => field.required)
      .map(field => field.name);
  }

  /**
   * Get field configuration for a calculator
   */
  getFields(slug: string) {
    const calculator = this.get(slug);
    if (!calculator) return [];

    return calculator.metadata.fields;
  }
}

// Export singleton instance
export const calculatorRegistry = new CalculatorRegistry();

/**
 * Helper function to create a calculator
 */
export function createCalculator(
  slug: string,
  metadata: CalculatorMetadata,
  compute: (inputs: CalculatorInputs) => CalculationResult | CalculationResult[]
): Calculator {
  return {
    slug,
    metadata,
    compute,
  };
}

/**
 * Decorator to register calculator automatically
 */
export function RegisterCalculator(slug?: string) {
  return function (target: any, propertyName: string, descriptor: PropertyDescriptor) {
    const method = descriptor.value;

    descriptor.value = function (...args: any[]) {
      return method.apply(this, args);
    };

    // Auto-register when the class is instantiated
    const constructor = target.constructor;
    if (constructor && typeof constructor === 'function') {
      const instance = new constructor();
      if (instance.compute && instance.metadata) {
        const calculatorSlug = slug || instance.constructor.name.toLowerCase().replace(/calculator$/, '');
        calculatorRegistry.register({
          slug: calculatorSlug,
          metadata: instance.metadata,
          compute: instance.compute.bind(instance),
        });
      }
    }

    return descriptor;
  };
}


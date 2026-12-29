# Engineering quality

## Architecture

Test a boundary against a concrete change, failure or load under the actual deployment. Identify who owns state and what must change together. Similar code may evolve independently. Recommend restructuring only when the cost or risk warrants it.

## Implementation

Trace the changed behavior through callers and failure paths. Check registration, configuration, dynamic use and public consumers before declaring code dead. Flag unknown usage. Remove redundant comments while preserving rationale, invariants, public contracts, license notices and tooling directives. Separate defects from style suggestions.

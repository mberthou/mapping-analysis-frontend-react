# Binning Configuration Database Persistence Specification

**Date**: January 3, 2026  
**Version**: 1.0  
**Status**: Specification Draft

---

## 1. Overview

This specification defines how binning configurations should be persisted to the mocked database helper. It establishes data models, API contracts, and use cases for saving and retrieving binning rules for semiconductor device classification.

---

## 2. Current State

### 2.1 Existing Binning Type

```typescript
export type BinType = {
  id: number;
  name: string;
  formula: string;
  color: string;
};
```

### 2.2 Current Mocked Database Services

The mocked database (`mocked_database.ts`) currently provides:
- `getAllProductIds()` - returns unique Product IDs
- `getSampleIds(productId?)` - returns Sample IDs
- `getMeasurementIds(productId, sampleId)` - returns Measurement IDs
- `getSampleData(productId, sampleId, measurementId)` - returns single MappingData record

---

## 3. Data Model Extensions

### 3.1 BinningConfiguration Type

```typescript
export type BinningConfiguration = {
  id: string;                          // Unique identifier (UUID or generated)
  name: string;                        // Configuration name (e.g., "Grade A Standard")
  description: string;                 // Human-readable description
  bins: BinType[];                     // Array of bin definitions
  createdAt: Date;                     // Timestamp when created
  updatedAt: Date;                     // Timestamp when last updated
  createdBy: string;                   // User/system that created this config
  updatedBy: string;                   // User/system that last updated
  isActive: boolean;                   // Whether this is the active configuration
  version: number;                     // Configuration version (for change tracking)
  tags?: string[];                     // Optional tags for filtering
};
```

### 3.2 BinningConfigurationMetadata Type

```typescript
export type BinningConfigurationMetadata = {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
  version: number;
};
```

### 3.3 BinningApplicationResult Type

```typescript
export type BinningApplicationResult = {
  sampleId: string;
  measurementId: string;
  binId: number;
  binName: string;
  binColor: string;
  appliedAt: Date;
  configurationId: string;
};
```

---

## 4. API Specifications

### 4.1 Configuration Management

#### 4.1.1 Save/Create Binning Configuration

**Function**: `saveBinningConfiguration(config: BinningConfiguration): string`

**Purpose**: Persist a new or updated binning configuration to the mocked database.

**Parameters**:
- `config`: Complete BinningConfiguration object

**Returns**: 
- Configuration ID (string) on success

**Behavior**:
- If `config.id` is null/undefined, generate a new UUID
- Set `updatedAt` to current timestamp
- If this is the first configuration, set `isActive = true`
- If `isActive = true`, deactivate other configurations
- Store in memory (mocked_database_data or new mocking structure)

**Error Handling**:
- Throw error if bins array is empty
- Throw error if duplicate bin names exist within configuration

**Example**:
```typescript
const config: BinningConfiguration = {
  id: undefined,
  name: "Grade A Standard",
  description: "High-yield classification for Grade A products",
  bins: [
    { id: 1, name: "Premium", formula: "Vf > 0.5 && Ir < 1e-6", color: "#00FF00" },
    { id: 2, name: "Standard", formula: "Vf > 0.3 && Ir < 1e-5", color: "#FFFF00" },
  ],
  createdAt: new Date(),
  updatedAt: new Date(),
  createdBy: "system",
  updatedBy: "system",
  isActive: true,
  version: 1,
  tags: ["production", "grade-a"]
};

const configId = saveBinningConfiguration(config);
```

---

#### 4.1.2 Retrieve Binning Configuration

**Function**: `getBinningConfiguration(configId: string): BinningConfiguration | undefined`

**Purpose**: Retrieve a specific binning configuration by ID.

**Parameters**:
- `configId`: Unique configuration identifier

**Returns**: 
- Complete BinningConfiguration object or undefined if not found

**Example**:
```typescript
const config = getBinningConfiguration("config-uuid-123");
```

---

#### 4.1.3 Retrieve Active Configuration

**Function**: `getActiveBinningConfiguration(): BinningConfiguration | undefined`

**Purpose**: Get the currently active binning configuration.

**Parameters**: None

**Returns**:
- Active BinningConfiguration or undefined if none set

**Example**:
```typescript
const activeConfig = getActiveBinningConfiguration();
```

---

#### 4.1.4 List All Configurations

**Function**: `getAllBinningConfigurations(): BinningConfiguration[]`

**Purpose**: Retrieve all binning configurations.

**Parameters**: None

**Returns**:
- Array of BinningConfiguration objects (empty if none)

**Example**:
```typescript
const configs = getAllBinningConfigurations();
```

---

#### 4.1.5 Delete Configuration

**Function**: `deleteBinningConfiguration(configId: string): boolean`

**Purpose**: Remove a binning configuration from the mocked database.

**Parameters**:
- `configId`: Configuration ID to delete

**Returns**:
- `true` if successfully deleted, `false` if not found

**Behavior**:
- Prevent deletion of active configurations (throw error or return false)
- Can delete if alternative configuration exists

**Error Handling**:
- Throw error if attempting to delete active configuration without reassigning

**Example**:
```typescript
const success = deleteBinningConfiguration("config-uuid-123");
```

---

#### 4.1.6 Set Active Configuration

**Function**: `setActiveBinningConfiguration(configId: string): boolean`

**Purpose**: Activate a specific binning configuration for its product.

**Parameters**:
- `configId`: Configuration to activate

**Returns**:
- `true` on success, `false` if not found

**Behavior**:
- Deactivate all other configurations
- Set `isActive = true` on target configuration
- Update `updatedAt` timestamp

**Example**:
```typescript
const activated = setActiveBinningConfiguration("config-uuid-123");
```

---

### 4.2 Configuration Metadata & Filtering

#### 4.2.1 List All Configuration Metadata

**Function**: `getBinningConfigurationMetadataList(): BinningConfigurationMetadata[]`

**Purpose**: Get lightweight metadata list for UI display without full configuration data.

**Parameters**: None

**Returns**:
- Array of BinningConfigurationMetadata objects

**Example**:
```typescript
const allMetadata = getBinningConfigurationMetadataList();
```

---

#### 4.2.2 Search Configurations

**Function**: `searchBinningConfigurations(query: string): BinningConfiguration[]`

**Purpose**: Search configurations by name or description.

**Parameters**:
- `query`: Search term

**Returns**:
- Array of matching BinningConfiguration objects

**Behavior**:
- Case-insensitive search on name and description fields

**Example**:
```typescript
const results = searchBinningConfigurations("Grade A");
```

---

### 4.3 Application & Validation

#### 4.3.1 Validate Configuration

**Function**: `validateBinningConfiguration(config: BinningConfiguration): { valid: boolean; errors: string[] }`

**Purpose**: Validate a binning configuration before saving.

**Parameters**:
- `config`: BinningConfiguration to validate

**Returns**:
- Object with `valid` boolean and array of error messages

**Validation Rules**:
- ✓ Configuration has a name (non-empty string)
- ✓ Configuration has a description
- ✓ Bins array is not empty
- ✓ All bins have unique IDs within configuration
- ✓ All bins have unique names within configuration
- ✓ All formulas are syntactically valid
- ✓ All colors are valid hex/color format

**Example**:
```typescript
const validation = validateBinningConfiguration(config);
if (!validation.valid) {
  console.error("Validation errors:", validation.errors);
}
```

---

#### 4.3.2 Apply Configuration to Sample Data

**Function**: `applyBinningToSampleMeasurements(configId: string, productId: string, sampleId: string): BinningApplicationResult[]`

**Purpose**: Apply a binning configuration to all measurements in a sample.

**Parameters**:
- `configId`: Configuration to apply
- `productId`: Product ID
- `sampleId`: Sample ID

**Returns**:
- Array of BinningApplicationResult objects (one per measurement)

**Behavior**:
- Load configuration from database (config is independent of product/sample)
- Get all measurements for the sample
- Apply binning rules to each measurement
- Return results with timestamps

**Example**:
```typescript
const results = applyBinningToSampleMeasurements("config-uuid-123", "PROD-001", "SAMPLE-001");
console.log(`Applied binning to ${results.length} measurements`);
```

---

## 5. Storage Implementation Details

### 5.1 Mocked Database Storage Structure

Extend `mocked_database_data.ts` or create new storage:

```typescript
// In mocked_database.ts
let binningConfigurations: BinningConfiguration[] = [];

// Optional: Load from persistent source or initialize with defaults
export function initializeBinningConfigurations(configs: BinningConfiguration[]) {
  binningConfigurations = configs;
}
```

### 5.2 In-Memory Storage Considerations

- Configurations stored as array in memory
- Simulates database persistence
- Reset on page refresh (acceptable for mocked state)
- Can be extended to use localStorage for client-side persistence

### 5.3 Future Migration Path

When transitioning from mocked to real database:
1. Implement same API interface in real database module
2. Use dependency injection to swap implementations
3. No changes required in consuming components

---

## 6. Usage Examples

### 6.1 Creating and Saving a New Configuration

```typescript
import { 
  saveBinningConfiguration, 
  setActiveBinningConfiguration,
  validateBinningConfiguration 
} from '../services/mocked_database';

const newConfig: BinningConfiguration = {
  id: undefined,
  name: "Premium Grade Classification",
  description: "Defines premium vs standard devices based on electrical specs",
  bins: [
    {
      id: 1,
      name: "Premium",
      formula: "Vf > 0.6 && Ir < 1e-7 && Vb > 50",
      color: "#00AA00"
    },
    {
      id: 2,
      name: "Standard",
      formula: "Vf > 0.4 && Ir < 1e-5 && Vb > 30",
      color: "#FFFF00"
    },
    {
      id: 3,
      name: "Reject",
      formula: "true", // Default bin for non-matching devices
      color: "#FF0000"
    }
  ],
  createdAt: new Date(),
  updatedAt: new Date(),
  createdBy: "user@example.com",
  updatedBy: "user@example.com",
  isActive: false,
  version: 1
};

// Validate first
const validation = validateBinningConfiguration(newConfig);
if (validation.valid) {
  // Save
  const configId = saveBinningConfiguration(newConfig);
  
  // Activate if desired
  setActiveBinningConfiguration(configId);
  console.log("Configuration saved and activated:", configId);
} else {
  console.error("Validation failed:", validation.errors);
}
```

### 6.2 Loading and Applying Configuration

```typescript
import { 
  getActiveBinningConfiguration,
  applyBinningToSampleMeasurements 
} from '../services/mocked_database';

const activeConfig = getActiveBinningConfiguration();
if (activeConfig) {
  const results = applyBinningToSampleMeasurements(
    activeConfig.id,
    "PROD-2024-001",
    "SAMPLE-12345"
  );
  
  results.forEach(result => {
    console.log(`Measurement ${result.measurementId}: ${result.binName} (${result.binColor})`);
  });
}
```

### 6.3 Comparing Multiple Configurations

```typescript
import { getAllBinningConfigurations } from '../services/mocked_database';

const configs = getAllBinningConfigurations();
console.log(`Found ${configs.length} configurations`);

configs.forEach(config => {
  console.log(`- ${config.name} (v${config.version}, ${config.isActive ? 'ACTIVE' : 'inactive'})`);
  console.log(`  Created: ${config.createdAt}`);
  console.log(`  Bins: ${config.bins.map(b => b.name).join(', ')}`);
});
```

---

## 7. Integration Points

### 7.1 Components That Will Use This API

- **Binning Editor Component**: Save/update configurations
- **Binning Configuration Selector**: List and activate configurations
- **Wafer/Sample Viewer**: Apply active configuration for visualization
- **Binning History/Audit**: View configuration versions and changes
- **Export/Import**: Save configurations to file, load from file

### 7.2 State Management Integration

Consider using:
- React Context for current active configuration
- useReducer for configuration list state
- Memoization for configuration lookups

---

## 8. Testing Requirements

### 8.1 Unit Tests

- ✓ Valid configuration persistence and retrieval
- ✓ UUID generation for new configs
- ✓ Activation state management (only one active per product)
- ✓ Configuration validation rules
- ✓ Formula evaluation in binning application
- ✓ Error handling for invalid inputs
- ✓ Deletion constraints

### 8.2 Integration Tests

- ✓ End-to-end save → load → apply workflow
- ✓ Multiple products with independent configurations
- ✓ Configuration update preserving version history
- ✓ Search and filter functionality

---

## 9. Future Enhancements

1. **Configuration Versioning**: Track all historical versions
2. **Change Tracking**: Record who changed what and when
3. **Rollback Capability**: Revert to previous configuration versions
4. **Configuration Cloning**: Duplicate existing configurations as templates
5. **Export/Import**: Save configurations to JSON files
6. **Real Database Migration**: Replace mocked storage with actual database
7. **Multi-User Support**: User-specific active configurations
8. **Configuration Templates**: Pre-built binning templates for common products

---

## 10. API Reference Summary

| Function | Purpose | Returns |
|----------|---------|---------|
| `saveBinningConfiguration()` | Create/update configuration | Configuration ID |
| `getBinningConfiguration()` | Get specific configuration | BinningConfiguration \| undefined |
| `getActiveBinningConfiguration()` | Get active configuration | BinningConfiguration \| undefined |
| `getAllBinningConfigurations()` | List all configurations | BinningConfiguration[] |
| `deleteBinningConfiguration()` | Remove configuration | boolean |
| `setActiveBinningConfiguration()` | Activate configuration | boolean |
| `getBinningConfigurationMetadataList()` | Get all metadata | BinningConfigurationMetadata[] |
| `searchBinningConfigurations()` | Search configurations | BinningConfiguration[] |
| `validateBinningConfiguration()` | Validate config | { valid: boolean; errors: string[] } |
| `applyBinningToSampleMeasurements()` | Apply to sample data | BinningApplicationResult[] |

---

## 11. Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-01-03 | Initial specification |


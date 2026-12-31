export enum EndPoints {
  Health = '/health',
  Locations = '/api/v1/bovine/locations?',
  Generation = '/api/v1/cads/systemadmin/generation',
  GenerationScenarios = '/api/v1/cads/systemadmin/generation/scenarios',
  Upload = '/api/v1/cads/test-support/files',
  Promote = '/api/v1/cads/systemadmin/promote/',
  DBAdminCtsImport = '/api/v1/cads/systemadmin/dbadmin/cts-import',
  GenerationDependencies = '/api/v1/cads/systemadmin/generation/dependencies'
}

export enum Queries {
  SelectAllLocationsIdentifiers = "select *, TO_CHAR(lid_current_modified_date, 'YYYY-MM-DD') AS lid_current_modified_date from cts.ct_location_identifiers;",
  SelectAllLocations = "SELECT *, TO_CHAR(loc_current_modified_date, 'YYYY-MM-DD') AS loc_current_modified_date, TO_CHAR(loc_effective_to, 'YYYY-MM-DD') AS loc_effective_to FROM cts.ct_locations;",
  SelectAllFileImports = 'select * from cads.cts_file_imports;',
  SelectAllTransactions = 'select * from cts_transactions.ct_locations;'
}

export enum AuthFile {
  User = 'playwright/.auth/user.json'
}

export enum ScenarioTypes {
  BulkInsert = 'bulk',
  Delta = 'delta'
}

export enum PromoteTypes {
  Bulk = 'CtsBulk',
  Delta = 'CtsDelta'
}

export enum FileNames {
  Path = 'data/',
  BulkUpload0001 = 'CTSM_CADS_PREP_BULK_00001_001_CT_LOCATIONS_2026-07-28-094638.csv'
}

export enum RunStatuses {
  Accepted = 'Accepted',
  Failed = 'failed',
  Planning = 'planning',
  Ready = 'ready',
  ProcessingBulk = 'processing bulk',
  BulkCompleted = 'bulk completed',
  ProcessingErrors = 'processing errors',
  ErrorsCompleted = 'errors completed',
  Complete = 'bulk complete',
  CompleteWithErrors = 'complete with errors'
}

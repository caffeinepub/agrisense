import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Alert {
    id: bigint;
    alertTime: Time;
    readingType: ReadingType;
    issueDetected: string;
    recommendedAction: string;
    severity: SeverityLevel;
}
export interface AdvisoryInput {
    soilMoisture: bigint;
    weatherForecast: string;
    temperature: bigint;
    diseaseSymptoms: Array<string>;
    humidity: bigint;
    cropType: string;
}
export type Time = bigint;
export interface SensorReading {
    id: bigint;
    readingType: ReadingType;
    value: bigint;
    timestamp: bigint;
}
export interface Recommendation {
    id: bigint;
    cropDensity?: bigint;
    recommendationType: RecommendationType;
    averageYield?: bigint;
    notes: Array<string>;
    timestamp: bigint;
    cropType?: string;
}
export interface FarmProfile {
    startTime: Time;
    elevation?: bigint;
    irrigationSystem: string;
    soilType: string;
    userId: Principal;
    cropTypes: Array<string>;
    areaSize: bigint;
    location: string;
    farmId: string;
}
export interface DiseaseScan {
    id: bigint;
    scanTime: Time;
    confidenceLevel: bigint;
    symptomsObserved: Array<string>;
    detectedIssues: Array<string>;
    suggestedActions: Array<string>;
}
export interface WeatherReading {
    precipitation: bigint;
    temperature: bigint;
    humidity: bigint;
    timestamp: bigint;
}
export interface UserProfile {
    startTime: Time;
    elevation?: bigint;
    irrigationSystem: string;
    soilType: string;
    cropTypes: Array<string>;
    areaSize: bigint;
    location: string;
    farmId: string;
}
export enum ReadingType {
    soilMoisture = "soilMoisture",
    temperature = "temperature",
    humidity = "humidity"
}
export enum RecommendationType {
    forecastAnalysis = "forecastAnalysis",
    diseaseManagement = "diseaseManagement",
    cropSelection = "cropSelection",
    irrigation = "irrigation"
}
export enum SeverityLevel {
    low = "low",
    high = "high",
    critical = "critical",
    medium = "medium"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    analyzeDisease(params: AdvisoryInput): Promise<DiseaseScan>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createFarmProfile(profile: FarmProfile): Promise<FarmProfile>;
    generateCropSelectionRecommendation(params: AdvisoryInput): Promise<Recommendation>;
    generateIrrigationRecommendation(params: AdvisoryInput): Promise<Recommendation>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCurrentAlerts(): Promise<Array<Alert>>;
    getCurrentSensors(): Promise<Array<SensorReading>>;
    getFarmProfile(): Promise<FarmProfile | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getWeatherForecast(): Promise<Array<WeatherReading>>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}

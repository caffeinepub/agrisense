import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  module Alert {
    public func compare(a : Alert, b : Alert) : Order.Order {
      Int.compare(b.alertTime, a.alertTime);
    };
  };

  module SensorReading {
    public func compare(a : SensorReading, b : SensorReading) : Order.Order {
      Int.compare(b.timestamp, a.timestamp);
    };
  };

  module WeatherReading {
    public func compareByTimestamp(a : WeatherReading, b : WeatherReading) : Order.Order {
      Nat.compare(a.timestamp.toNat(), b.timestamp.toNat());
    };
  };

  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    farmId : Text;
    location : Text;
    soilType : Text;
    cropTypes : [Text];
    irrigationSystem : Text;
    areaSize : Nat;
    elevation : ?Nat;
    startTime : Time.Time;
  };

  public type AdvisoryInput = {
    soilMoisture : Nat;
    temperature : Nat;
    humidity : Nat;
    weatherForecast : Text;
    cropType : Text;
    diseaseSymptoms : [Text];
  };

  public type SensorReading = {
    id : Nat;
    timestamp : Int;
    readingType : ReadingType;
    value : Nat;
  };

  public type ReadingType = {
    #soilMoisture;
    #temperature;
    #humidity;
  };

  public type WeatherReading = {
    timestamp : Int;
    temperature : Nat;
    humidity : Nat;
    precipitation : Nat;
  };

  public type Recommendation = {
    id : Nat;
    timestamp : Int;
    recommendationType : RecommendationType;
    cropType : ?Text;
    cropDensity : ?Nat;
    averageYield : ?Nat;
    notes : [Text];
  };

  public type RecommendationType = {
    #irrigation;
    #cropSelection;
    #diseaseManagement;
    #forecastAnalysis;
  };

  public type DiseaseScan = {
    id : Nat;
    scanTime : Time.Time;
    symptomsObserved : [Text];
    detectedIssues : [Text];
    suggestedActions : [Text];
    confidenceLevel : Nat;
  };

  public type Alert = {
    id : Nat;
    alertTime : Time.Time;
    readingType : ReadingType;
    issueDetected : Text;
    recommendedAction : Text;
    severity : SeverityLevel;
  };

  public type SeverityLevel = {
    #low;
    #medium;
    #high;
    #critical;
  };

  public type FarmProfile = {
    userId : Principal;
    farmId : Text;
    location : Text;
    soilType : Text;
    cropTypes : [Text];
    irrigationSystem : Text;
    areaSize : Nat;
    elevation : ?Nat;
    startTime : Time.Time;
  };

  var currentReadingId = 0;
  var currentIrrigationId = 0;
  var currentScanId = 0;
  var currentCropId = 0;
  var nextFarmId = 0;
  var nextAlertId = 0;

  let userProfiles = Map.empty<Principal, UserProfile>();
  let farmProfiles = Map.empty<Principal, FarmProfile>();
  let activeAlerts = Map.empty<Nat, Alert>();
  let historicalSensorData = Map.empty<Nat, [SensorReading]>();
  let weatherForecast = Map.empty<Text, [WeatherReading]>();
  let pastRecommendations = Map.empty<Nat, [Recommendation]>();
  let historicalAnalyses = Map.empty<Nat, [DiseaseScan]>();

  // Required user profile functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Farm profile management
  public shared ({ caller }) func createFarmProfile(profile : FarmProfile) : async FarmProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create farm profiles");
    };

    let farmId = nextFarmId;
    nextFarmId += 1;
    let newProfile : FarmProfile = {
      userId = caller;
      farmId = farmId.toText();
      location = profile.location;
      soilType = profile.soilType;
      cropTypes = profile.cropTypes;
      irrigationSystem = profile.irrigationSystem;
      areaSize = profile.areaSize;
      elevation = profile.elevation;
      startTime = profile.startTime;
    };
    farmProfiles.add(caller, newProfile);
    newProfile;
  };

  public query ({ caller }) func getFarmProfile() : async ?FarmProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view farm profiles");
    };
    farmProfiles.get(caller);
  };

  // Weather forecast - requires user authentication
  public query ({ caller }) func getWeatherForecast() : async [WeatherReading] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access weather forecasts");
    };

    let defaultForecast : [WeatherReading] = [
      {
        timestamp = -1;
        temperature = 0;
        humidity = 0;
        precipitation = 0;
      },
    ];

    let forecast = weatherForecast.get("future");
    let actualForecast = switch (forecast) {
      case (?forecastValues) { forecastValues };
      case (null) { defaultForecast };
    };

    let now = Time.now();
    let filteredForecast = actualForecast.filter(
      func(reading) { reading.timestamp >= now }
    );

    filteredForecast.sort(WeatherReading.compareByTimestamp);
  };

  // Irrigation recommendation - requires user authentication
  public query ({ caller }) func generateIrrigationRecommendation(params : AdvisoryInput) : async Recommendation {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can generate irrigation recommendations");
    };

    {
      id = 1;
      timestamp = 1683013328404000000;
      recommendationType = #irrigation;
      cropType = null;
      cropDensity = null;
      averageYield = null;
      notes = [
        "Recommended to irrigate fields twice this week due to below-average rainfall.",
        "Adjust irrigation schedule based on soil moisture levels.",
      ];
    };
  };

  // Crop selection recommendation - requires user authentication
  public query ({ caller }) func generateCropSelectionRecommendation(params : AdvisoryInput) : async Recommendation {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can generate crop recommendations");
    };

    {
      id = 2;
      timestamp = 1683013328404000000;
      recommendationType = #cropSelection;
      cropType = ?"Maize";
      cropDensity = ?25000;
      averageYield = ?4500;
      notes = [
        "Maize is highly recommended for this season based on current weather and soil conditions.",
        "Expected yield is 4,500 kg/ha if optimal practices are followed.",
        "Switch to maize earlier in the season for best results.",
      ];
    };
  };

  // Disease analysis - requires user authentication
  public query ({ caller }) func analyzeDisease(params : AdvisoryInput) : async DiseaseScan {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can analyze diseases");
    };

    {
      id = 1;
      scanTime = 1683013328404000000;
      symptomsObserved = params.diseaseSymptoms;
      detectedIssues = [
        "Early signs of fungal infection detected. Monitor symptoms closely.",
      ];
      suggestedActions = [
        "Spray recommended fungicide treatment if symptoms worsen.",
        "Increase surveillance of affected areas.",
      ];
      confidenceLevel = 85;
    };
  };

  // Current alerts - requires user authentication
  public query ({ caller }) func getCurrentAlerts() : async [Alert] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view alerts");
    };

    let alertIterator = activeAlerts.values();
    let alertsArray = alertIterator.toArray();
    alertsArray.sort();
  };

  // Current sensor readings - requires user authentication
  public query ({ caller }) func getCurrentSensors() : async [SensorReading] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view sensor data");
    };

    let allReadings = historicalSensorData.values().toArray();
    if (allReadings.size() > 0) {
      allReadings[0];
    } else {
      [];
    };
  };
};

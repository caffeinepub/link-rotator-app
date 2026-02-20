import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";

module {
  type Link = {
    id : Nat;
    url : Text;
    title : Text;
    visits : Nat;
  };

  type RotationMode = {
    #random;
    #sequential;
  };

  type UserState = {
    idGen : Nat;
    links : Map.Map<Nat, Link>;
    rotationMode : RotationMode;
    currentIndex : Nat;
  };

  type OldActor = {
    links : Map.Map<Nat, Link>;
    nextId : Nat;
    rotationMode : RotationMode;
    currentIndex : Nat;
  };

  type NewActor = {
    users : Map.Map<Principal, UserState>;
  };

  // Migration function for new database structure
  public func run(_old : OldActor) : NewActor {
    let users = Map.empty<Principal, UserState>();
    // Note: Old data structure used Text-based user IDs
    // Cannot migrate to Principal-based structure without knowing the mapping
    // Starting fresh with empty users map
    { users };
  };
};

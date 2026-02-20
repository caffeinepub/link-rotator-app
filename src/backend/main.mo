import AccessControl "authorization/access-control";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Migration "migration";

(with migration = Migration.run)
actor {
  // Initialize the access control state
  let accessControlState = AccessControl.initState();

  // Required access control functions
  public shared ({ caller }) func initializeAccessControl() : async () {
    AccessControl.initialize(accessControlState, caller);
  };

  public query ({ caller }) func getCallerUserRole() : async AccessControl.UserRole {
    AccessControl.getUserRole(accessControlState, caller);
  };

  public shared ({ caller }) func assignCallerUserRole(user : Principal, role : AccessControl.UserRole) : async () {
    // Admin-only check happens inside
    AccessControl.assignRole(accessControlState, caller, user, role);
  };

  public query ({ caller }) func isCallerAdmin() : async Bool {
    AccessControl.isAdmin(accessControlState, caller);
  };

  // User profile type and functions
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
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

  // Link Rotator Application Logic
  type LinkInput = {
    url : Text;
    title : Text;
  };

  type Link = LinkInput and {
    id : Nat;
    visits : Nat;
  };

  type RotationMode = {
    #random;
    #sequential;
  };

  module Link {
    public func compare(link1 : Link, link2 : Link) : Order.Order {
      Nat.compare(link1.id, link2.id);
    };
  };

  type UserState = {
    idGen : Nat;
    links : Map.Map<Nat, Link>;
    rotationMode : RotationMode;
    currentIndex : Nat;
  };

  let users = Map.empty<Principal, UserState>();

  func getUserState(caller : Principal) : UserState {
    switch (users.get(caller)) {
      case (null) {
        Runtime.trap("User state not initialized. Please login first.");
      };
      case (?userState) { userState };
    };
  };

  func getLink(userState : UserState, linkId : Nat) : Link {
    switch (userState.links.get(linkId)) {
      case (null) { Runtime.trap("Link not found") };
      case (?link) { link };
    };
  };

  public shared ({ caller }) func login() : async () {
    // Prevent anonymous principals from logging in
    if (caller.isAnonymous()) {
      Runtime.trap("Anonymous principals cannot login");
    };

    // Require user permission level
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can login");
    };

    // Check if user already has state
    switch (users.get(caller)) {
      case (?_) {
        // User already logged in, do nothing
        return;
      };
      case (null) {
        // Initialize new user state
        let initialState : UserState = {
          idGen = 0;
          links = Map.empty<Nat, Link>();
          rotationMode = #random;
          currentIndex = 0;
        };
        users.add(caller, initialState);
      };
    };
  };

  public shared ({ caller }) func addLink(link : LinkInput) : async Nat {
    // Require user permission level
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add links");
    };

    let userState = getUserState(caller);

    if (userState.links.size() >= 20) {
      Runtime.trap("Maximum number of links reached");
    };

    let newLink : Link = {
      id = userState.idGen;
      visits = 0;
      url = link.url;
      title = link.title;
    };

    userState.links.add(newLink.id, newLink);
    let updatedState = {
      userState with
      idGen = userState.idGen + 1;
    };
    users.add(caller, updatedState);
    newLink.id;
  };

  public shared ({ caller }) func updateLink(id : Nat, link : LinkInput) : async () {
    // Require user permission level
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update links");
    };

    let userState = getUserState(caller);
    let existingLink = getLink(userState, id);

    let updatedLink = {
      existingLink with
      url = link.url;
      title = link.title;
    };
    userState.links.add(id, updatedLink);
  };

  public shared ({ caller }) func deleteLink(id : Nat) : async () {
    // Require user permission level
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete links");
    };

    let userState = getUserState(caller);

    if (not userState.links.containsKey(id)) {
      Runtime.trap("Link not found");
    };
    userState.links.remove(id);
  };

  public shared ({ caller }) func setRotationMode(mode : RotationMode) : async () {
    // Require user permission level
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can set rotation mode");
    };

    let userState = getUserState(caller);

    users.add(caller, {
      userState with
      rotationMode = mode;
      currentIndex = 0;
    });
  };

  public query ({ caller }) func getLinks() : async [Link] {
    // Require user permission level
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view links");
    };

    let userState = getUserState(caller);
    userState.links.values().toArray().sort();
  };

  public query ({ caller }) func getRotationMode() : async RotationMode {
    // Require user permission level
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view rotation mode");
    };

    let userState = getUserState(caller);
    userState.rotationMode;
  };

  public query ({ caller }) func getLinksCount() : async Nat {
    // Require user permission level
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view links count");
    };

    let userState = getUserState(caller);
    userState.links.size();
  };

  public shared ({ caller }) func queryGetLink(id : Nat) : async Link {
    // Require user permission level
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access links");
    };

    let userState = getUserState(caller);
    let link = getLink(userState, id);
  
    // Increment visit count
    let updatedLink = { link with visits = link.visits + 1 };
    userState.links.add(id, updatedLink);
  
    updatedLink;
  };
};

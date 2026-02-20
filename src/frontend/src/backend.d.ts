import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface LinkInput {
    url: string;
    title: string;
}
export interface Link {
    id: bigint;
    url: string;
    title: string;
    visits: bigint;
}
export interface UserProfile {
    name: string;
}
export enum RotationMode {
    random = "random",
    sequential = "sequential"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addLink(link: LinkInput): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteLink(id: bigint): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getLinks(): Promise<Array<Link>>;
    getLinksCount(): Promise<bigint>;
    getRotationMode(): Promise<RotationMode>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    initializeAccessControl(): Promise<void>;
    isCallerAdmin(): Promise<boolean>;
    login(): Promise<void>;
    queryGetLink(id: bigint): Promise<Link>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    setRotationMode(mode: RotationMode): Promise<void>;
    updateLink(id: bigint, link: LinkInput): Promise<void>;
}

import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface ShippingInfo {
    country: string;
    city: string;
    postalCode: string;
    name: string;
    email: string;
    address: string;
}
export interface OrderItem {
    perfume: Perfume;
    quantity: bigint;
}
export interface Perfume {
    id: bigint;
    name: string;
    description: string;
    stock: bigint;
    middleNotes: Array<string>;
    category: string;
    baseNotes: Array<string>;
    brand: string;
    image: ExternalBlob;
    price: bigint;
    topNotes: Array<string>;
}
export interface Order {
    id: bigint;
    shipping: ShippingInfo;
    totalAmount: bigint;
    items: Array<OrderItem>;
}
export interface backendInterface {
    filterByBrand(brand: string): Promise<Array<Perfume>>;
    filterByCategory(category: string): Promise<Array<Perfume>>;
    filterByPriceRange(minPrice: bigint, maxPrice: bigint): Promise<Array<Perfume>>;
    getOrder(orderId: bigint): Promise<Order | null>;
    listOrders(): Promise<Array<Order>>;
    listPerfumes(): Promise<Array<Perfume>>;
    placeOrder(items: Array<OrderItem>, shipping: ShippingInfo, totalAmount: bigint): Promise<Order>;
    searchPerfumes(searchTerm: string): Promise<Array<Perfume>>;
}

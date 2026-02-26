import Array "mo:core/Array";
import List "mo:core/List";
import Text "mo:core/Text";
import Iter "mo:core/Iter";

import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  include MixinStorage();

  type Perfume = {
    id : Nat;
    name : Text;
    brand : Text;
    category : Text;
    description : Text;
    price : Nat; // in USD cents
    stock : Nat;
    topNotes : [Text];
    middleNotes : [Text];
    baseNotes : [Text];
    image : Storage.ExternalBlob;
  };

  type ShippingInfo = {
    name : Text;
    email : Text;
    address : Text;
    city : Text;
    postalCode : Text;
    country : Text;
  };

  type OrderItem = {
    perfume : Perfume;
    quantity : Nat;
  };

  type Order = {
    id : Nat;
    items : [OrderItem];
    shipping : ShippingInfo;
    totalAmount : Nat;
  };

  let perfumes = List.empty<Perfume>();
  let orders = List.empty<Order>();
  var nextOrderId = 1;

  public query ({ caller }) func listPerfumes() : async [Perfume] {
    perfumes.toArray();
  };

  public query ({ caller }) func searchPerfumes(searchTerm : Text) : async [Perfume] {
    let term = searchTerm.toLower();
    perfumes.filter(
      func(p) {
        p.name.toLower().contains(#text(term)) or p.brand.toLower().contains(#text(term));
      }
    ).toArray();
  };

  public query ({ caller }) func filterByCategory(category : Text) : async [Perfume] {
    perfumes.filter(func(p) { p.category == category }).toArray();
  };

  public query ({ caller }) func filterByPriceRange(minPrice : Nat, maxPrice : Nat) : async [Perfume] {
    perfumes.filter(func(p) { p.price >= minPrice and p.price <= maxPrice }).toArray();
  };

  public query ({ caller }) func filterByBrand(brand : Text) : async [Perfume] {
    perfumes.filter(func(p) { p.brand == brand }).toArray();
  };

  public shared ({ caller }) func placeOrder(items : [OrderItem], shipping : ShippingInfo, totalAmount : Nat) : async Order {
    let order : Order = {
      id = nextOrderId;
      items;
      shipping;
      totalAmount;
    };
    orders.add(order);
    nextOrderId += 1;
    order;
  };

  public query ({ caller }) func getOrder(orderId : Nat) : async ?Order {
    orders.values().find(func(o) { o.id == orderId });
  };

  public query ({ caller }) func listOrders() : async [Order] {
    orders.toArray();
  };
};

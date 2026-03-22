actor {
  public query func getProducts() : async Text {
    return "ok";
  };

  public func generateAd(productName: Text, description: Text) : async Text {
    return productName # " - " # description;
  };

  public func buildStore(storeName: Text, productId: Text) : async Text {
    return storeName # " - " # productId;
  };
}

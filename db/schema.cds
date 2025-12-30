namespace dashboard;

entity Industries {
  key ID   : UUID;
  name     : String;
}

entity Offerings {
  key ID        : UUID;
  name          : String;
  type          : String;   // SERVICE | PRODUCT
  description   : String;
}

entity IndustryOfferings {
  key ID          : UUID;
  industry        : Association to Industries;
  offering        : Association to Offerings;
  isActive        : Boolean;
}

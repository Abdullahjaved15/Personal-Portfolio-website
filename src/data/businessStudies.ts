type Study = {
  need: string;
  solution: string;
  modules: string[];
  design: string;
  impact: string;
};

// Public summaries only. No customer records, deployment URLs or source links.
export const studies: Record<string, Study> = {
  "dealership-management-system": {
    need: "When a car changes hands, the dealership needs to know which vehicle sold, who bought it and what remains available.",
    solution: "I built a dealership dashboard where staff can manage stock, look up a customer and record a sale against a vehicle.",
    modules: ["Vehicle inventory", "Customer records", "Sales"],
    design: "Two vehicles can share a make and model. The sales workflow needs to reference the individual vehicle and buyer so their records stay distinct.",
    impact: "Staff can trace a sale back to the buyer and the vehicle from one system."
  },
  "clothing-shop-pos": {
    need: "A clothing shop needs to know what is still available while customers are checking out.",
    solution: "I built a clothing ERP that brings the product catalog and stock records into the checkout process.",
    modules: ["Product catalog", "Stock management", "Retail checkout"],
    design: "A product description identifies what the store sells. Its stock level changes with each sale. The key was keeping those two kinds of information connected.",
    impact: "The team can check a product’s stock and record its sale without switching tools."
  },
  "mobile-shop-pos": {
    need: "The shop needs to see which phones are on hand and look up previous sales for a particular product.",
    solution: "I built a retail dashboard that pairs mobile product inventory with a record of individual transactions.",
    modules: ["Phone inventory", "Sales history", "Shop overview"],
    design: "A stock count describes the present, while a transaction describes a past sale. Both views need to refer to the same product as inventory changes.",
    impact: "The owner can review sales alongside available stock when planning purchases."
  },
  "fbr-integrated-pos": {
    need: "Retail staff need to complete a sale at the counter and connect the transaction to Pakistan’s Federal Board of Revenue (FBR).",
    solution: "I integrated the FBR transaction workflow into the point-of-sale application.",
    modules: ["Checkout", "Sales records", "FBR integration"],
    design: "The challenge was translating the sale recorded at checkout into the format expected by the external integration while keeping the cashier’s workflow simple.",
    impact: "Cashiers can handle checkout and the associated FBR transaction within the same application."
  },
  "sports-arena-booking-system": {
    need: "Before confirming a reservation, staff need to know whether the requested time is available.",
    solution: "I built a desktop booking tool with a Tkinter interface and PostgreSQL storage for the arena schedule.",
    modules: ["Availability", "Reservations", "Schedule"],
    design: "The schedule and the booking form need to agree on which slots are taken. The availability view depends on the same reservation records that staff manage.",
    impact: "Staff can check a time slot and record a booking in one place."
  },
  "water-supply-management": {
    need: "When a customer asks about service, staff need to find the correct account and its service records together.",
    solution: "I built an operations dashboard that organizes water supply activity around customer records.",
    modules: ["Customers", "Service records", "Supply operations"],
    design: "One customer can have many service entries. The important distinction is between information about the account and information about each service.",
    impact: "Staff can review a customer’s service history when handling an inquiry."
  },
  "toy-store-pos": {
    need: "The store needs to track the quantities of different toys sold at the counter and the stock still on the shelves.",
    solution: "I built a point-of-sale application for toy sales and product inventory.",
    modules: ["Product records", "Checkout", "Stock tracking"],
    design: "A single purchase can include several toys. Each item’s quantity needs to be associated with the correct product in inventory.",
    impact: "Staff can handle a multi-item sale and review remaining inventory in the same application."
  },
  "javed-and-sons": {
    need: "Wholesale fruit merchants manage seasonal produce, changing prices and bulk orders across multiple buyers.",
    solution: "I built a marketplace where merchants list batches of produce, manage orders and follow transactions.",
    modules: ["Produce listings", "Bulk orders", "Transaction history"],
    design: "I used indexed MongoDB records for produce search and connected the React dashboard to Express endpoints for inventory and orders.",
    impact: "Merchants can follow a batch from listing through a buyer’s order and review related transactions."
  }
};

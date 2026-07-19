/*
  NAVELLA PRODUCT CATALOGUE DATA
  ------------------------------
  Add, remove, or edit products only in this file.
  IMPORTANT: replace every gemLink placeholder with the exact GeM listing URL
  before publishing. A placeholder opens the GeM homepage instead.
*/
const GEM_HOME = "https://gem.gov.in/";

const categories = [
  { name: "Stationery", icon: "✎", description: "Pens, paper, files & desk tools", subcategories: ["Pens & Pencils", "Markers", "Files & Folders", "Staplers & Punches", "Paper & Notebooks", "Envelopes", "Desk Organizers"] },
  { name: "Steel Almirahs", icon: "▥", description: "Secure office storage", subcategories: ["2 Door Almirahs", "Almirahs with Locker", "Filing Cabinets", "Heavy Duty Storage"] },
  { name: "Printers", icon: "▰", description: "Print, scan & copy solutions", subcategories: ["Monochrome Laser Printers", "Colour Ink Tank Printers", "Multifunction Printers", "Colour Laser Printers"] },
  { name: "Registers & Bells", icon: "▤", description: "Daily office essentials", subcategories: ["Attendance Registers", "Stock Registers", "Wired Call Bells", "Wireless Call Bells"] },
  { name: "Geysers", icon: "♨", description: "Instant & storage water heaters", subcategories: ["Instant Geysers", "15 Litre Storage Geysers", "25 Litre Storage Geysers"] },
  { name: "Air Purifiers", icon: "〰", description: "Cleaner indoor air", subcategories: ["HEPA Air Purifiers", "Large Area Purifiers"] },
  { name: "Air Conditioners", icon: "❄", description: "Cooling for every workspace", subcategories: ["Split Air Conditioners", "Window Air Conditioners", "Inverter Air Conditioners", "1 Ton ACs", "1.5 Ton ACs", "2 Ton ACs"] }
];

const products = [
  {id:1,name:"Premium Ball Pen, Blue Ink (Pack of 50)",category:"Stationery",price:420,image:"pen",specs:["Smooth blue ink","Comfortable grip","Pack of 50 pens"],gemLink:GEM_HOME},
  {id:2,name:"HB Wooden Pencil with Eraser (Pack of 100)",category:"Stationery",price:350,image:"pencil",specs:["HB graphite lead","Pre-sharpened wooden pencils","Pack of 100"],gemLink:GEM_HOME},
  {id:3,name:"Permanent Marker, Assorted Colours (Pack of 10)",category:"Stationery",price:280,image:"marker",specs:["Quick-drying permanent ink","Chisel tip","Pack of 10 assorted colours"],gemLink:GEM_HOME},
  {id:4,name:"Lever Arch File, A4, Blue (Pack of 10)",category:"Stationery",price:980,image:"files",specs:["A4 document storage","Durable board cover","Metal lever mechanism"],gemLink:GEM_HOME},
  {id:5,name:"Heavy Duty Stapler with Pins",category:"Stationery",price:620,image:"stapler",specs:["Metal body","Staples up to 50 sheets","Includes compatible pins"],gemLink:GEM_HOME},
  {id:6,name:"Two Hole Paper Punch, Metal",category:"Stationery",price:490,image:"punch",specs:["Punches up to 20 sheets","Metal construction","Easy waste-tray emptying"],gemLink:GEM_HOME},
  {id:7,name:"A4 Copier Paper, 75 GSM (Box of 5 Reams)",category:"Stationery",price:1650,image:"paper",specs:["75 GSM white paper","500 sheets per ream","For laser and inkjet printing"],gemLink:GEM_HOME},
  {id:8,name:"Hard Bound Office Notebook, A4 (Pack of 10)",category:"Stationery",price:1250,image:"notebook",specs:["200 ruled pages each","Hard bound cover","Pack of 10 notebooks"],gemLink:GEM_HOME},
  {id:9,name:"DL Envelopes, Self Seal (Pack of 500)",category:"Stationery",price:740,image:"envelope",specs:["Standard DL size","Self-seal flap","Pack of 500"],gemLink:GEM_HOME},
  {id:10,name:"Mesh Desk Organizer Set, Black",category:"Stationery",price:890,image:"organizer",specs:["Multiple compartments","Powder-coated metal mesh","For pens, notes and files"],gemLink:GEM_HOME},
  {id:11,name:"Steel Almirah, 2 Door, 78 Inch",category:"Steel Almirahs",price:18500,image:"almirah",specs:["Heavy-duty steel construction","Four adjustable shelves","Locking arrangement"],gemLink:GEM_HOME},
  {id:12,name:"Steel Almirah with Locker, 78 Inch",category:"Steel Almirahs",price:22400,image:"almirah",specs:["Built-in internal locker","Powder-coated finish","Four storage shelves"],gemLink:GEM_HOME},
  {id:13,name:"Steel Filing Cabinet, 4 Drawer",category:"Steel Almirahs",price:16800,image:"cabinet",specs:["Four full-extension drawers","Central locking","Suitable for A4 files"],gemLink:GEM_HOME},
  {id:14,name:"Heavy Duty Steel Storage Cupboard, 4 Door",category:"Steel Almirahs",price:54000,image:"almirah",specs:["Four lockable doors","High-capacity institutional storage","Reinforced steel body"],gemLink:GEM_HOME},
  {id:15,name:"Monochrome Laser Printer",category:"Printers",price:14200,image:"printer",specs:["Fast black-and-white printing","Automatic duplex printing","USB and network connectivity"],gemLink:GEM_HOME},
  {id:16,name:"Colour Ink Tank Printer",category:"Printers",price:17800,image:"printer",specs:["Low-cost colour printing","Refillable ink tank","Wireless connectivity"],gemLink:GEM_HOME},
  {id:17,name:"Multifunction Laser Printer (Print / Scan / Copy)",category:"Printers",price:32500,image:"printer",specs:["Print, copy and scan","Automatic document feeder","Network-ready"],gemLink:GEM_HOME},
  {id:18,name:"Colour Multifunction Laser Printer",category:"Printers",price:58750,image:"printer",specs:["Professional colour output","Duplex printing and scanning","For shared office use"],gemLink:GEM_HOME},
  {id:19,name:"Attendance Register, Hard Bound",category:"Registers & Bells",price:340,image:"register",specs:["Numbered ruled pages","Hard bound cover","Suitable for attendance records"],gemLink:GEM_HOME},
  {id:20,name:"Stock Register, 200 Pages",category:"Registers & Bells",price:460,image:"register",specs:["Columnar format","Hard bound","For inventory record keeping"],gemLink:GEM_HOME},
  {id:21,name:"Wired Office Call Bell",category:"Registers & Bells",price:1150,image:"bell",specs:["Desktop push button","Clear audible alert","Suitable for office counters"],gemLink:GEM_HOME},
  {id:22,name:"Wireless Service Call Bell Set",category:"Registers & Bells",price:2850,image:"bell",specs:["Wireless button and receiver","Adjustable volume","Multi-button compatible"],gemLink:GEM_HOME},
  {id:23,name:"Instant Water Geyser, 3 Litre",category:"Geysers",price:5200,image:"geyser",specs:["3 litre instant heating","High-pressure compatible","Safety thermostat"],gemLink:GEM_HOME},
  {id:24,name:"Storage Water Geyser, 15 Litre",category:"Geysers",price:8900,image:"geyser",specs:["15 litre capacity","Energy-efficient insulation","Glass-lined tank"],gemLink:GEM_HOME},
  {id:25,name:"Storage Water Geyser, 25 Litre",category:"Geysers",price:11750,image:"geyser",specs:["25 litre capacity","Multiple safety systems","Suitable for sustained use"],gemLink:GEM_HOME},
  {id:26,name:"HEPA Air Purifier for Office Rooms",category:"Air Purifiers",price:21400,image:"purifier",specs:["HEPA filtration","Air quality indicator","For medium office rooms"],gemLink:GEM_HOME},
  {id:27,name:"Large Area Air Purifier with HEPA Filter",category:"Air Purifiers",price:52900,image:"purifier",specs:["High CADR air cleaning","Multi-stage filtration","For meeting rooms and halls"],gemLink:GEM_HOME},
  {id:28,name:"1 Ton Inverter Split Air Conditioner",category:"Air Conditioners",price:34500,image:"ac",specs:["1 ton cooling capacity","Inverter compressor","Copper condenser"],gemLink:GEM_HOME},
  {id:29,name:"1.5 Ton Inverter Split Air Conditioner",category:"Air Conditioners",price:41200,image:"ac",specs:["1.5 ton cooling capacity","Energy-efficient inverter","Copper condenser"],gemLink:GEM_HOME},
  {id:30,name:"2 Ton Inverter Split Air Conditioner",category:"Air Conditioners",price:56800,image:"ac",specs:["2 ton capacity","High ambient cooling","Inverter technology"],gemLink:GEM_HOME},
  {id:31,name:"1.5 Ton Window Air Conditioner",category:"Air Conditioners",price:36900,image:"ac",specs:["1.5 ton capacity","Compact window installation","Copper condenser"],gemLink:GEM_HOME}
];

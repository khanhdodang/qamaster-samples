export const risks=[
  {id:'double-charge',impact:5,likelihood:3,detectability:4,owner:'payments',critical:true},
  {id:'lost-inventory',impact:4,likelihood:3,detectability:3,owner:'orders',critical:true},
  {id:'delayed-email',impact:2,likelihood:2,detectability:2,owner:'communications',critical:false},
  {id:'shipping-contract',impact:3,likelihood:2,detectability:3,owner:'shipping',critical:true},
  {id:'footer-visual',impact:1,likelihood:2,detectability:1,owner:'web',critical:false},
  {id:'auth-scope',impact:5,likelihood:2,detectability:3,owner:'identity',critical:true},
];
export const edges=[
  {id:'orders-payments',owner:'payments',risk:'double-charge'},
  {id:'payments-shipping',owner:'shipping',risk:'shipping-contract'},
  {id:'orders-inventory',owner:'orders',risk:'lost-inventory'},
];
export const tests=[
  {id:'payment-retry',level:'unit',owner:'payments',minutes:12,risks:['double-charge'],ready:true},
  {id:'payment-contract',level:'contract',edge:'orders-payments',owner:'payments',minutes:8,risks:['double-charge'],ready:true},
  {id:'shipping-contract',level:'contract',edge:'payments-shipping',owner:'shipping',minutes:6,risks:['shipping-contract'],ready:true},
  {id:'inventory-contract',level:'contract',edge:'orders-inventory',owner:'orders',minutes:6,risks:['lost-inventory'],ready:true},
  {id:'auth-check',level:'integration',owner:'identity',minutes:10,risks:['auth-scope'],ready:true},
  {id:'checkout-recovery',level:'e2e',owner:'orders',minutes:18,risks:['double-charge','lost-inventory','shipping-contract'],ready:false},
  {id:'notification-retry',level:'integration',owner:'communications',minutes:8,risks:['delayed-email'],ready:true},
  {id:'footer-visual',level:'visual',owner:'web',minutes:5,risks:['footer-visual'],ready:true},
];
export const priority=['payment-retry','auth-check','payment-contract','checkout-recovery','inventory-contract','shipping-contract','notification-retry','footer-visual'];
export const gates=[
 {id:'payment-retry',critical:true},{id:'payment-contract',critical:true},{id:'auth-check',critical:true},
 {id:'inventory-contract',critical:true},{id:'shipping-contract',critical:true},{id:'checkout-recovery',critical:true},
 {id:'notification-retry',critical:false},{id:'footer-visual',critical:false}
];

// Two QA weeks: 10 QA-days of estimated work, expressed in minutes at 480/day.
export const twoWeekTests=[
 {id:'payment-rule-and-retry',minutes:3*480,ready:true},
 {id:'payment-contract-seam',minutes:2*480,ready:true},
 {id:'shipping-contract-seam',minutes:1*480,ready:true},
 {id:'inventory-contract-and-retry',minutes:1*480,ready:true},
 {id:'checkout-happy-recovery',minutes:2*480,ready:true},
 {id:'shipping-smoke',minutes:1*480,ready:true},
 {id:'shipping-label-format-matrix',minutes:2*480,ready:true},
];
